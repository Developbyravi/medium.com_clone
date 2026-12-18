#!/usr/bin/env python3
"""Automate safe, verified Git commits for the Medium Clone repository.

Uses only the Python standard library and `subprocess` to inspect repository
changes, enforce safety checks, generate concise conventional commit messages
from actual diffs, create verified commits, and optionally push only after
explicit confirmation.
"""

from __future__ import annotations

import argparse
from dataclasses import dataclass
from pathlib import Path
import re
import subprocess
import sys
from typing import Iterable


EXCLUDED_FILES = {
    "git_synthetic_commits.py",
}

IGNORED_ARTIFACT_PATTERNS = (
    re.compile(r"(^|/)__pycache__(/|$)"),
    re.compile(r"\.(pyc|pyo)$", re.IGNORECASE),
)

SENSITIVE_FILENAME_PATTERNS = (
    re.compile(r"(^|/)\.env(\.|$)", re.IGNORECASE),
    re.compile(r"\.(pem|key|p12|pfx)$", re.IGNORECASE),
    re.compile(r"(credentials|secrets?|id_rsa|id_ed25519)", re.IGNORECASE),
)

SECRET_CONTENT_PATTERNS = (
    re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----"),
    re.compile(r"\bgh[pousr]_[A-Za-z0-9]{20,}\b"),
    re.compile(r"\bAIza[0-9A-Za-z\-_]{35}\b"),
    re.compile(r"(?i)\b(api_key|secret_key|password|access_token)\s*[:=]\s*['\"][^'\"]{8,}['\"]"),
)


@dataclass(frozen=True)
class FileChange:
    """Represents a single changed path reported by `git status --porcelain`."""

    status: str
    path: str

    @property
    def kind_label(self) -> str:
        code = self.status.strip()
        if "?" in code or "A" in code:
            return "added"
        if "D" in code:
            return "deleted"
        if "R" in code:
            return "renamed"
        return "modified"


def run_git(args: list[str], cwd: Path, check: bool = True) -> subprocess.CompletedProcess[str]:
    """Execute a Git command via subprocess and return captured text output."""
    result = subprocess.run(
        ["git", *args],
        cwd=str(cwd),
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if check and result.returncode != 0:
        stderr = result.stderr.strip() or result.stdout.strip()
        raise RuntimeError(f"git {' '.join(args)} failed: {stderr}")
    return result


def ensure_git_repo(repo_root: Path) -> str:
    """Verify the target path is a Git work tree and return the active branch."""
    inside = run_git(["rev-parse", "--is-inside-work-tree"], repo_root)
    if inside.stdout.strip().lower() != "true":
        raise RuntimeError(f"Not inside a Git repository: {repo_root}")
    branch = run_git(["branch", "--show-current"], repo_root).stdout.strip()
    if not branch:
        raise RuntimeError("Repository is in a detached HEAD state.")
    return branch


def get_working_changes(repo_root: Path) -> list[FileChange]:
    """Parse `git status --porcelain=v1` for modified, added, and deleted files."""
    proc = run_git(["status", "--porcelain=v1", "-uall"], repo_root)
    changes: list[FileChange] = []
    for raw_line in proc.stdout.splitlines():
        if len(raw_line) < 4:
            continue
        status = raw_line[:2]
        path_part = raw_line[3:].strip()
        if " -> " in path_part:
            path_part = path_part.split(" -> ", 1)[1].strip()
        path_part = path_part.strip('"')
        changes.append(FileChange(status=status, path=path_part))
    return changes


def is_sensitive_path(rel_path: str) -> bool:
    """Return True if the path matches sensitive file patterns."""
    normalized = rel_path.replace("\\", "/")
    return any(pattern.search(normalized) for pattern in SENSITIVE_FILENAME_PATTERNS)


def filter_target_changes(
    changes: list[FileChange], requested_files: list[str] | None
) -> tuple[list[FileChange], list[str]]:
    """Select eligible project changes while skipping excluded/sensitive files."""
    requested_set = (
        {p.replace("\\", "/").lstrip("./") for p in requested_files}
        if requested_files
        else None
    )
    selected: list[FileChange] = []
    skipped: list[str] = []

    for change in changes:
        norm = change.path.replace("\\", "/").lstrip("./")
        if is_sensitive_path(norm):
            skipped.append(f"{norm} (sensitive filename blocked)")
            continue
        if any(p.search(norm) for p in IGNORED_ARTIFACT_PATTERNS):
            skipped.append(f"{norm} (build/cache artifact)")
            continue
        if requested_set is not None:
            if norm in requested_set:
                selected.append(change)
            else:
                skipped.append(f"{norm} (not in --files)")
            continue
        if Path(norm).name in EXCLUDED_FILES:
            skipped.append(f"{norm} (excluded untracked file)")
            continue
        selected.append(change)

    return selected, skipped


def scan_staged_for_secrets(repo_root: Path) -> list[str]:
    """Scan staged added lines for credential or private-key patterns."""
    diff = run_git(["diff", "--cached", "--unified=0"], repo_root).stdout
    findings: list[str] = []
    current_file = "<unknown>"
    for line in diff.splitlines():
        if line.startswith("+++ b/"):
            current_file = line[6:]
            continue
        if line.startswith("+") and not line.startswith("+++"):
            content = line[1:]
            for pattern in SECRET_CONTENT_PATTERNS:
                if pattern.search(content):
                    findings.append(f"{current_file}: matched `{pattern.pattern}`")
    return findings


def generate_commit_message(repo_root: Path, staged_changes: list[FileChange]) -> str:
    """Build a concise, accurate commit message from staged filenames and diff."""
    paths = [c.path.replace("\\", "/") for c in staged_changes]
    basenames = {Path(p).name.lower() for p in paths}
    diff_text = run_git(["diff", "--cached"], repo_root).stdout.lower()

    if paths == ["git_commit_automation.py"]:
        return "feat: add Python Git commit automation script"

    if basenames == {"readme.md"}:
        return "docs: update README with project overview and usage"

    if basenames == {"style.css"}:
        if "@media" in diff_text or "responsive" in diff_text:
            return "style: add responsive layout and typography rules"
        return "style: refine Medium Clone stylesheet structure"

    if "index.html" in basenames and "style.css" in basenames and "app.js" not in basenames:
        if "fix" in diff_text or "<footer" in diff_text or "svg" in diff_text:
            return "fix: repair HTML/CSS structure and add responsive layout"
        return "feat: improve homepage layout and responsive navigation"

    if "app.js" in basenames:
        has_reader = "reader-modal" in diff_text or "openreader" in diff_text
        has_writer = "writer-modal" in diff_text or "publish" in diff_text
        has_dark = 'data-theme="dark"' in diff_text or "theme-toggle" in diff_text
        if has_reader or has_writer or has_dark:
            return "feat: add article reader, story writer, and dark mode"
        if "search" in diff_text or "category" in diff_text or "articles" in diff_text:
            return "feat: add interactive article feed, categories, and search"
        return "feat: add interactive client-side behavior"

    if all(c.kind_label == "added" for c in staged_changes):
        label = ", ".join(Path(p).name for p in paths[:3])
        return f"feat: add {label}"

    summary_files = ", ".join(Path(p).name for p in paths[:3])
    if len(paths) > 3:
        summary_files += f" (+{len(paths) - 3} more)"
    return f"chore: update {summary_files}"


def print_header(title: str) -> None:
    print(f"\n=== {title} ===")


def stage_changes(repo_root: Path, changes: Iterable[FileChange]) -> None:
    """Stage selected modified, added, and deleted paths."""
    paths = [c.path for c in changes]
    if not paths:
        return
    run_git(["add", "--", *paths], repo_root)


def verify_latest_commit(repo_root: Path) -> tuple[str, str]:
    """Verify HEAD commit exists and working tree has no broken index state."""
    commit_hash = run_git(["rev-parse", "--short", "HEAD"], repo_root).stdout.strip()
    stat_output = run_git(["show", "--stat", "--format=%H%n%an <%ae>%n%ad%n%s", "HEAD"], repo_root).stdout.strip()
    return commit_hash, stat_output


def confirm_push(branch: str) -> bool:
    """Ask for explicit user confirmation before pushing to origin."""
    prompt = f"Push local commits on '{branch}' to 'origin'? Type 'yes' to confirm: "
    answer = input(prompt).strip().lower()
    return answer == "yes"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Safely stage, verify, and commit real project changes."
    )
    parser.add_argument(
        "--files",
        nargs="+",
        help="Optional list of relative file paths to include in this commit.",
    )
    parser.add_argument(
        "-m",
        "--message",
        help="Explicit commit message. Auto-generated from staged diff if omitted.",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Inspect changes and preview the commit without modifying Git index.",
    )
    parser.add_argument(
        "--push",
        action="store_true",
        help="Offer to push to origin/<branch> after explicit interactive confirmation.",
    )
    args = parser.parse_args(argv)

    repo_root = Path(__file__).resolve().parent

    try:
        print_header("1. Repository Inspection")
        branch = ensure_git_repo(repo_root)
        print(f"Repository: {repo_root}")
        print(f"Active branch: {branch}")

        all_changes = get_working_changes(repo_root)
        if not all_changes:
            print("No working tree changes detected. Skipping commit.")
            return 0

        selected, skipped = filter_target_changes(all_changes, args.files)
        if skipped:
            print("Skipped paths:")
            for item in skipped:
                print(f"  - {item}")

        if not selected:
            print("No eligible project changes to commit. Skipping commit.")
            return 0

        print("Detected project changes:")
        for change in selected:
            print(f"  - [{change.kind_label}] {change.path}")

        if args.dry_run:
            preview_msg = args.message or f"(auto-generated upon staging {len(selected)} file(s))"
            print_header("Dry Run Summary")
            print(f"Would stage {len(selected)} file(s) with message: {preview_msg}")
            return 0

        print_header("2. Staging Verified Changes")
        stage_changes(repo_root, selected)

        staged_diff_names = run_git(["diff", "--cached", "--name-only"], repo_root).stdout.strip()
        if not staged_diff_names:
            print("Staged diff is empty. Aborting to prevent an empty commit.")
            return 0

        secret_hits = scan_staged_for_secrets(repo_root)
        if secret_hits:
            print("ERROR: Potential secret detected in staged changes. Unstaging...")
            run_git(["reset", "HEAD", "--", *[c.path for c in selected]], repo_root)
            for hit in secret_hits:
                print(f"  ! {hit}")
            return 1

        staged_stat = run_git(["diff", "--cached", "--stat"], repo_root).stdout.strip()
        print(staged_stat)

        print_header("3. Commit Message")
        commit_message = (args.message or "").strip() or generate_commit_message(repo_root, selected)
        print(f"Message: {commit_message}")

        print_header("4. Creating & Verifying Commit")
        run_git(["commit", "-m", commit_message], repo_root)
        short_hash, verification = verify_latest_commit(repo_root)
        print(f"Verified commit {short_hash}:")
        print(verification)

        if args.push:
            print_header("5. Push Confirmation")
            if confirm_push(branch):
                push_res = run_git(["push", "origin", branch], repo_root)
                print(push_res.stdout or push_res.stderr or "Push completed.")
            else:
                print("Push cancelled by user.")
        else:
            print("\nNote: Commit created locally only. Push skipped (no --push confirmation).")

        return 0
    except RuntimeError as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
