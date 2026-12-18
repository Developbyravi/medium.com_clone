(() => {
    "use strict";

    const DEFAULT_ARTICLES = [
        {
            id: "css-architecture-2026",
            title: "Why Modern CSS Needs Fewer Frameworks and Better Primitives",
            subtitle: "Container queries, CSS variables, and grid subgrid solve layout problems that once required heavy abstractions.",
            author: "Ananya Rao",
            initials: "AR",
            avatarColor: "#1a8917",
            publication: "Frontend Craft",
            category: "Technology",
            date: "Dec 12",
            readTime: "6 min read",
            claps: 428,
            trendingRank: "01",
            staffPick: true,
            thumbColor: "#1e3a34",
            thumbLabel: "CSS",
            paragraphs: [
                "Over the past decade, frontend teams reached for utility abstractions and CSS-in-JS libraries to compensate for gaps in native CSS. Today, custom properties, cascade layers, and responsive clamp() functions cover most of those ergonomics natively.",
                "When you lean on standard primitives, your bundle shrinks, specificity stays predictable, and debugging in browser DevTools becomes immediate instead of decoding generated class hashes.",
                "Start small: define semantic design tokens at :root, use CSS Grid for macro layout, and let Flexbox handle micro alignment."
            ]
        },
        {
            id: "python-git-workflows",
            title: "Automating Safe Git Workflows with Python's Standard Library",
            subtitle: "How subprocess, pathlib, and diff inspection prevent accidental empty commits and leaked credentials.",
            author: "Ravi Khile",
            initials: "RK",
            avatarColor: "#242424",
            publication: "Engineering Notes",
            category: "Programming",
            date: "Dec 15",
            readTime: "5 min read",
            claps: 512,
            trendingRank: "02",
            staffPick: true,
            thumbColor: "#2c2f3f",
            thumbLabel: "Python",
            paragraphs: [
                "Developer tooling is most reliable when it has zero third-party dependencies. Python's subprocess and pathlib modules give you everything required to wrap Git safely.",
                "Before staging files, a clean automation script checks git status --porcelain, filters out build artifacts or sensitive filenames, and scans staged diffs for secret patterns.",
                "Verification after committing—via git rev-parse and git show --stat—ensures every commit reflects real, tested work."
            ]
        },
        {
            id: "editorial-typography-web",
            title: "The Quiet Power of Editorial Typography on the Web",
            subtitle: "Line length, serif contrast, and generous whitespace turn dense technical writing into calm reading.",
            author: "Elena Vance",
            initials: "EV",
            avatarColor: "#7c3aed",
            publication: "Design Systems Weekly",
            category: "Design",
            date: "Dec 10",
            readTime: "4 min read",
            claps: 319,
            trendingRank: "03",
            staffPick: false,
            thumbColor: "#4a2c40",
            thumbLabel: "Type",
            paragraphs: [
                "Readers decide within seconds whether an article feels inviting or exhausting. That impression comes from measure, vertical rhythm, and contrast—not flashy animations.",
                "Pairing a crisp sans-serif interface font for metadata with an expressive serif for long-form prose helps readers separate navigation from deep reading.",
                "Aim for 60 to 72 characters per line and at least 1.5 line height for sustained reading comfort."
            ]
        },
        {
            id: "local-first-web-apps",
            title: "Building Local-First Interfaces Without Backend Complexity",
            subtitle: "Thoughtful state modeling and localStorage persistence make static web apps feel alive and immediate.",
            author: "Marcus Chen",
            initials: "MC",
            avatarColor: "#0f766e",
            publication: "Web Architecture",
            category: "Programming",
            date: "Dec 08",
            readTime: "7 min read",
            claps: 287,
            trendingRank: "04",
            staffPick: true,
            thumbColor: "#14532d",
            thumbLabel: "State",
            paragraphs: [
                "Not every interactive web application needs a cloud database on day one. By structuring UI state around clean JSON models, static sites can support bookmarks, claps, and drafts instantly.",
                "The key is defensive serialization: validate parsed payloads, provide sensible fallback defaults, and avoid trusting raw user strings in HTML injection.",
                "When your interface works instantaneously offline, users spend more time reading and creating."
            ]
        },
        {
            id: "ai-code-review-habits",
            title: "Three Habits That Make AI-Assisted Code Reviews Actually Useful",
            subtitle: "Why smaller diffs, explicit constraints, and automated verification outperform giant prompt dumps.",
            author: "Priya Nair",
            initials: "PN",
            avatarColor: "#b45309",
            publication: "Applied AI",
            category: "AI",
            date: "Dec 14",
            readTime: "5 min read",
            claps: 604,
            trendingRank: "05",
            staffPick: false,
            thumbColor: "#43302b",
            thumbLabel: "AI",
            paragraphs: [
                "AI reviewers excel when given focused diffs and clear invariants. Asking for a review on a 2,000-line commit invites generic comments.",
                "Instead, break changes into logical increments: one commit for layout fixes, one for interactive feed logic, and one for documentation.",
                "Pair automated checks with human judgment so every merged change stays clean and maintainable."
            ]
        },
        {
            id: "deep-work-for-builders",
            title: "Designing a Distraction-Free Morning Routine for Engineers",
            subtitle: "Protecting ninety minutes of uninterrupted focus before opening chat or pull request queues.",
            author: "Daniel Brooks",
            initials: "DB",
            avatarColor: "#1d4ed8",
            publication: "Mindful Engineering",
            category: "Productivity",
            date: "Dec 05",
            readTime: "4 min read",
            claps: 245,
            trendingRank: "06",
            staffPick: false,
            thumbColor: "#1e293b",
            thumbLabel: "Focus",
            paragraphs: [
                "Most engineering days fracture before 10 a.m. Notifications, quick status checks, and context switches silently tax working memory.",
                "Writing down one concrete deliverable the evening before lets you open your editor and make progress immediately.",
                "Consistency compounds: ninety focused minutes each morning beats six fragmented hours."
            ]
        },
        {
            id: "accessible-navigation-patterns",
            title: "Accessible Navigation Patterns Every Web Developer Should Know",
            subtitle: "Semantic landmarks, keyboard focus states, and lightweight disclosure menus without bloated scripts.",
            author: "Sofia Alvarez",
            initials: "SA",
            avatarColor: "#be123c",
            publication: "Inclusive Web",
            category: "Design",
            date: "Dec 02",
            readTime: "6 min read",
            claps: 198,
            trendingRank: null,
            staffPick: false,
            thumbColor: "#4c1d24",
            thumbLabel: "A11y",
            paragraphs: [
                "Accessibility starts with choosing the right HTML element. Native buttons, anchor links, and details/summary disclosures provide keyboard behavior out of the box.",
                "Adding aria-label attributes to icon-only controls and preserving visible focus rings helps keyboard and screen-reader users navigate confidently.",
                "Good semantics also simplify your CSS and JavaScript."
            ]
        }
    ];

    const CATEGORIES = ["For you", "Technology", "Programming", "Design", "AI", "Productivity", "Bookmarks"];
    const STORAGE_BOOKMARKS = "medium_clone_bookmarks_v1";
    const STORAGE_CLAPS = "medium_clone_claps_v1";
    const STORAGE_USER_ARTICLES = "medium_clone_user_articles_v1";
    const STORAGE_THEME = "medium_clone_theme_v1";

    const CATEGORY_COLORS = {
        Technology: "#1e3a34",
        Programming: "#2c2f3f",
        Design: "#4a2c40",
        AI: "#43302b",
        Productivity: "#1e293b",
    };

    const state = {
        userArticles: loadJsonArray(STORAGE_USER_ARTICLES),
        activeCategory: "For you",
        searchQuery: "",
        bookmarks: loadJsonSet(STORAGE_BOOKMARKS),
        claps: loadJsonObject(STORAGE_CLAPS),
        activeReaderId: null,
        theme: resolveInitialTheme(),
    };

    const dom = {
        searchInput: document.getElementById("search-input"),
        clearSearchBtn: document.getElementById("clear-search-btn"),
        trendingGrid: document.getElementById("trending-grid"),
        categoryBar: document.getElementById("category-bar"),
        feedSummary: document.getElementById("feed-summary"),
        resetFiltersBtn: document.getElementById("reset-filters-btn"),
        articleFeed: document.getElementById("article-feed"),
        emptyFeed: document.getElementById("empty-feed"),
        emptyResetBtn: document.getElementById("empty-reset-btn"),
        sidebarTopics: document.getElementById("sidebar-topics"),
        staffPicks: document.getElementById("staff-picks"),
        themeToggleBtn: document.getElementById("theme-toggle-btn"),
        mobileThemeBtn: document.getElementById("mobile-theme-btn"),
        mobileMenu: document.getElementById("mobile-menu"),
        readerModal: document.getElementById("reader-modal"),
        readerScrollBody: document.getElementById("reader-scroll-body"),
        readerProgressBar: document.getElementById("reader-progress-bar"),
        readerCategory: document.getElementById("reader-category"),
        readerTitle: document.getElementById("reader-title"),
        readerSubtitle: document.getElementById("reader-subtitle"),
        readerMeta: document.getElementById("reader-meta"),
        readerBody: document.getElementById("reader-body"),
        readerClapBtn: document.getElementById("reader-clap-btn"),
        readerBookmarkBtn: document.getElementById("reader-bookmark-btn"),
        closeReaderBtn: document.getElementById("close-reader-btn"),
        writerModal: document.getElementById("writer-modal"),
        writerForm: document.getElementById("writer-form"),
        openWriterBtn: document.getElementById("open-writer-btn"),
        mobileWriterBtn: document.getElementById("mobile-writer-btn"),
        heroWriterBtn: document.getElementById("hero-writer-btn"),
        closeWriterBtn: document.getElementById("close-writer-btn"),
        cancelWriterBtn: document.getElementById("cancel-writer-btn"),
        storyTitleInput: document.getElementById("story-title-input"),
        storySubtitleInput: document.getElementById("story-subtitle-input"),
        storyAuthorInput: document.getElementById("story-author-input"),
        storyCategoryInput: document.getElementById("story-category-input"),
        storyBodyInput: document.getElementById("story-body-input"),
    };

    function loadJsonArray(key) {
        try {
            const raw = localStorage.getItem(key);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }

    function loadJsonSet(key) {
        return new Set(loadJsonArray(key));
    }

    function loadJsonObject(key) {
        try {
            const raw = localStorage.getItem(key);
            const parsed = raw ? JSON.parse(raw) : {};
            return parsed && typeof parsed === "object" ? parsed : {};
        } catch {
            return {};
        }
    }

    function persistValue(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Ignore storage quota issues in restricted modes
        }
    }

    function resolveInitialTheme() {
        try {
            const saved = localStorage.getItem(STORAGE_THEME);
            if (saved === "dark" || saved === "light") {
                return saved;
            }
        } catch {
            // Ignore storage access errors
        }
        return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }

    function applyTheme(theme) {
        state.theme = theme;
        if (theme === "dark") {
            document.documentElement.setAttribute("data-theme", "dark");
        } else {
            document.documentElement.removeAttribute("data-theme");
        }
        const isDark = theme === "dark";
        dom.themeToggleBtn.textContent = isDark ? "Light mode" : "Dark mode";
        dom.themeToggleBtn.setAttribute("aria-pressed", String(isDark));
        dom.mobileThemeBtn.textContent = isDark ? "Switch to light mode" : "Switch to dark mode";
        try {
            localStorage.setItem(STORAGE_THEME, theme);
        } catch {
            // Ignore storage access errors
        }
    }

    function toggleTheme() {
        applyTheme(state.theme === "dark" ? "light" : "dark");
    }

    function getAllArticles() {
        return [...state.userArticles, ...DEFAULT_ARTICLES];
    }

    function findArticleById(id) {
        return getAllArticles().find((article) => article.id === id) || null;
    }

    function getClapCount(article) {
        const extra = Number(state.claps[article.id] || 0);
        return article.claps + extra;
    }

    function incrementClap(articleId) {
        state.claps[articleId] = Number(state.claps[articleId] || 0) + 1;
        persistValue(STORAGE_CLAPS, state.claps);
    }

    function toggleBookmark(articleId) {
        if (state.bookmarks.has(articleId)) {
            state.bookmarks.delete(articleId);
        } else {
            state.bookmarks.add(articleId);
        }
        persistValue(STORAGE_BOOKMARKS, [...state.bookmarks]);
    }

    function createAvatar(article) {
        const dot = document.createElement("span");
        dot.className = "avatar-dot";
        dot.style.backgroundColor = article.avatarColor;
        dot.textContent = article.initials;
        return dot;
    }

    function getFilteredArticles() {
        const query = state.searchQuery.trim().toLowerCase();
        return getAllArticles().filter((article) => {
            if (state.activeCategory === "Bookmarks" && !state.bookmarks.has(article.id)) {
                return false;
            }
            if (
                state.activeCategory !== "For you" &&
                state.activeCategory !== "Bookmarks" &&
                article.category !== state.activeCategory
            ) {
                return false;
            }
            if (!query) {
                return true;
            }
            const haystack = [
                article.title,
                article.subtitle,
                article.author,
                article.publication,
                article.category,
            ]
                .join(" ")
                .toLowerCase();
            return haystack.includes(query);
        });
    }

    function openReader(articleId) {
        const article = findArticleById(articleId);
        if (!article) {
            return;
        }
        state.activeReaderId = article.id;
        dom.readerCategory.textContent = article.category;
        dom.readerTitle.textContent = article.title;
        dom.readerSubtitle.textContent = article.subtitle;

        dom.readerMeta.replaceChildren();
        dom.readerMeta.append(createAvatar(article));
        const metaText = document.createElement("span");
        metaText.textContent = `${article.author} in ${article.publication} · ${article.date} · ${article.readTime}`;
        dom.readerMeta.append(metaText);

        dom.readerBody.replaceChildren();
        article.paragraphs.forEach((paragraph) => {
            const p = document.createElement("p");
            p.textContent = paragraph;
            dom.readerBody.append(p);
        });

        syncReaderActions(article);
        dom.readerProgressBar.style.width = "0%";
        dom.readerScrollBody.scrollTop = 0;
        dom.readerModal.hidden = false;
        document.body.classList.add("modal-open");
        dom.closeReaderBtn.focus();
    }

    function syncReaderActions(article) {
        const userClapped = Boolean(state.claps[article.id]);
        dom.readerClapBtn.className = `icon-action-btn${userClapped ? " active" : ""}`;
        dom.readerClapBtn.textContent = `👏 ${getClapCount(article)} claps`;

        const isSaved = state.bookmarks.has(article.id);
        dom.readerBookmarkBtn.className = `icon-action-btn${isSaved ? " active" : ""}`;
        dom.readerBookmarkBtn.textContent = isSaved ? "Saved to bookmarks" : "Save story";
    }

    function closeReader() {
        dom.readerModal.hidden = true;
        state.activeReaderId = null;
        if (dom.writerModal.hidden) {
            document.body.classList.remove("modal-open");
        }
    }

    function openWriter() {
        if (dom.mobileMenu) {
            dom.mobileMenu.open = false;
        }
        dom.writerModal.hidden = false;
        document.body.classList.add("modal-open");
        dom.storyTitleInput.focus();
    }

    function closeWriter() {
        dom.writerModal.hidden = true;
        if (dom.readerModal.hidden) {
            document.body.classList.remove("modal-open");
        }
    }

    function computeInitials(name) {
        const parts = name.trim().split(/\s+/).filter(Boolean);
        if (parts.length === 0) {
            return "ME";
        }
        if (parts.length === 1) {
            return parts[0].slice(0, 2).toUpperCase();
        }
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }

    function handlePublishStory(event) {
        event.preventDefault();
        const title = dom.storyTitleInput.value.trim();
        const subtitle = dom.storySubtitleInput.value.trim();
        const author = dom.storyAuthorInput.value.trim() || "Developbyravi";
        const category = dom.storyCategoryInput.value;
        const bodyRaw = dom.storyBodyInput.value.trim();

        if (!title || !subtitle || !bodyRaw) {
            return;
        }

        const paragraphs = bodyRaw
            .split(/\n\s*\n/)
            .map((p) => p.trim())
            .filter(Boolean);
        const wordCount = bodyRaw.split(/\s+/).filter(Boolean).length;
        const readMinutes = Math.max(1, Math.ceil(wordCount / 200));

        const newArticle = {
            id: `user-story-${Date.now()}`,
            title,
            subtitle,
            author,
            initials: computeInitials(author),
            avatarColor: "#1a8917",
            publication: "Community Drafts",
            category,
            date: "Just now",
            readTime: `${readMinutes} min read`,
            claps: 1,
            trendingRank: null,
            staffPick: false,
            isUserStory: true,
            thumbColor: CATEGORY_COLORS[category] || "#1e3a34",
            thumbLabel: category.slice(0, 6),
            paragraphs: paragraphs.length > 0 ? paragraphs : [bodyRaw],
        };

        state.userArticles.unshift(newArticle);
        persistValue(STORAGE_USER_ARTICLES, state.userArticles);

        dom.writerForm.reset();
        dom.storyAuthorInput.value = author;
        closeWriter();

        state.activeCategory = "For you";
        state.searchQuery = "";
        dom.searchInput.value = "";
        syncClearButton();
        renderAll();
        document.getElementById("stories")?.scrollIntoView({ behavior: "smooth" });
    }

    function deleteUserStory(articleId) {
        state.userArticles = state.userArticles.filter((item) => item.id !== articleId);
        state.bookmarks.delete(articleId);
        persistValue(STORAGE_USER_ARTICLES, state.userArticles);
        persistValue(STORAGE_BOOKMARKS, [...state.bookmarks]);
        renderAll();
    }

    function renderTrending() {
        dom.trendingGrid.replaceChildren();
        const trending = DEFAULT_ARTICLES.filter((item) => item.trendingRank);
        trending.forEach((article) => {
            const card = document.createElement("button");
            card.type = "button";
            card.className = "trending-card";
            card.addEventListener("click", () => openReader(article.id));

            const rank = document.createElement("span");
            rank.className = "trending-rank";
            rank.textContent = article.trendingRank;

            const body = document.createElement("div");
            body.className = "trending-body";

            const authorRow = document.createElement("div");
            authorRow.className = "trending-author";
            authorRow.append(createAvatar(article));
            const authorSpan = document.createElement("span");
            authorSpan.textContent = article.author;
            authorRow.append(authorSpan);

            const title = document.createElement("h3");
            title.className = "trending-title";
            title.textContent = article.title;

            const meta = document.createElement("p");
            meta.className = "trending-meta";
            meta.textContent = `${article.date} · ${article.readTime}`;

            body.append(authorRow, title, meta);
            card.append(rank, body);
            dom.trendingGrid.append(card);
        });
    }

    function renderCategories() {
        dom.categoryBar.replaceChildren();
        CATEGORIES.forEach((category) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.role = "tab";
            const isActive = state.activeCategory === category;
            btn.className = `category-pill${isActive ? " active" : ""}`;
            btn.setAttribute("aria-selected", String(isActive));
            btn.textContent =
                category === "Bookmarks" ? `Bookmarks (${state.bookmarks.size})` : category;
            btn.addEventListener("click", () => {
                state.activeCategory = category;
                renderFeed();
                renderCategories();
                renderSidebarTopics();
            });
            dom.categoryBar.append(btn);
        });
    }

    function renderSidebarTopics() {
        dom.sidebarTopics.replaceChildren();
        const topics = CATEGORIES.filter((cat) => cat !== "For you" && cat !== "Bookmarks");
        topics.forEach((topic) => {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = `topic-chip${state.activeCategory === topic ? " active" : ""}`;
            chip.textContent = topic;
            chip.addEventListener("click", () => {
                state.activeCategory = state.activeCategory === topic ? "For you" : topic;
                renderFeed();
                renderCategories();
                renderSidebarTopics();
            });
            dom.sidebarTopics.append(chip);
        });
    }

    function renderStaffPicks() {
        dom.staffPicks.replaceChildren();
        const picks = DEFAULT_ARTICLES.filter((article) => article.staffPick);
        picks.forEach((article) => {
            const item = document.createElement("button");
            item.type = "button";
            item.className = "staff-pick-item";
            item.addEventListener("click", () => openReader(article.id));

            const author = document.createElement("p");
            author.className = "staff-pick-author";
            author.textContent = `${article.author} in ${article.publication}`;

            const title = document.createElement("p");
            title.className = "staff-pick-title";
            title.textContent = article.title;

            item.append(author, title);
            dom.staffPicks.append(item);
        });
    }

    function renderFeed() {
        const filtered = getFilteredArticles();
        const hasFilter = state.activeCategory !== "For you" || state.searchQuery.trim() !== "";
        dom.resetFiltersBtn.hidden = !hasFilter;

        const labelParts = [`Showing ${filtered.length} ${filtered.length === 1 ? "story" : "stories"}`];
        if (state.activeCategory !== "For you") {
            labelParts.push(`in ${state.activeCategory}`);
        }
        if (state.searchQuery.trim()) {
            labelParts.push(`matching "${state.searchQuery.trim()}"`);
        }
        dom.feedSummary.textContent = labelParts.join(" ");

        dom.articleFeed.replaceChildren();
        dom.emptyFeed.hidden = filtered.length > 0;

        filtered.forEach((article) => {
            const card = document.createElement("article");
            card.className = "article-card";

            const content = document.createElement("div");
            content.className = "article-card-content";

            const authorRow = document.createElement("div");
            authorRow.className = "article-author-row";
            authorRow.append(createAvatar(article));

            const authorName = document.createElement("span");
            authorName.className = "author-name";
            authorName.textContent = article.author;

            const pubSpan = document.createElement("span");
            pubSpan.className = "author-pub";
            pubSpan.textContent = `in ${article.publication}`;

            authorRow.append(authorName, pubSpan);

            const titleBtn = document.createElement("button");
            titleBtn.type = "button";
            titleBtn.className = "article-title-btn";
            titleBtn.addEventListener("click", () => openReader(article.id));

            const title = document.createElement("h3");
            title.className = "article-title";
            title.textContent = article.title;
            titleBtn.append(title);

            const excerpt = document.createElement("p");
            excerpt.className = "article-excerpt";
            excerpt.textContent = article.subtitle;

            const footer = document.createElement("div");
            footer.className = "article-footer";

            const meta = document.createElement("div");
            meta.className = "article-meta";

            const dateRead = document.createElement("span");
            dateRead.textContent = `${article.date} · ${article.readTime}`;

            const tagBtn = document.createElement("button");
            tagBtn.type = "button";
            tagBtn.className = "topic-tag";
            tagBtn.textContent = article.category;
            tagBtn.addEventListener("click", () => {
                state.activeCategory = article.category;
                renderAll();
            });

            meta.append(dateRead, tagBtn);

            const actions = document.createElement("div");
            actions.className = "article-actions";

            const clapBtn = document.createElement("button");
            clapBtn.type = "button";
            const userClapped = Boolean(state.claps[article.id]);
            clapBtn.className = `icon-action-btn${userClapped ? " active" : ""}`;
            clapBtn.setAttribute("aria-label", `Clap for ${article.title}`);
            clapBtn.textContent = `👏 ${getClapCount(article)}`;
            clapBtn.addEventListener("click", () => {
                incrementClap(article.id);
                renderFeed();
            });

            const bookmarkBtn = document.createElement("button");
            bookmarkBtn.type = "button";
            const isSaved = state.bookmarks.has(article.id);
            bookmarkBtn.className = `icon-action-btn${isSaved ? " active" : ""}`;
            bookmarkBtn.setAttribute("aria-pressed", String(isSaved));
            bookmarkBtn.textContent = isSaved ? "Saved" : "Save";
            bookmarkBtn.addEventListener("click", () => {
                toggleBookmark(article.id);
                renderCategories();
                renderFeed();
            });

            actions.append(clapBtn, bookmarkBtn);

            if (article.isUserStory) {
                const deleteBtn = document.createElement("button");
                deleteBtn.type = "button";
                deleteBtn.className = "icon-action-btn danger";
                deleteBtn.textContent = "Delete";
                deleteBtn.addEventListener("click", () => deleteUserStory(article.id));
                actions.append(deleteBtn);
            }

            footer.append(meta, actions);
            content.append(authorRow, titleBtn, excerpt, footer);

            const thumb = document.createElement("button");
            thumb.type = "button";
            thumb.className = "article-thumb";
            thumb.style.backgroundColor = article.thumbColor;
            thumb.setAttribute("aria-label", `Read ${article.title}`);
            thumb.addEventListener("click", () => openReader(article.id));

            const thumbTopic = document.createElement("span");
            thumbTopic.textContent = article.category;

            const thumbCode = document.createElement("span");
            thumbCode.className = "article-thumb-code";
            thumbCode.textContent = article.thumbLabel;

            thumb.append(thumbTopic, thumbCode);
            card.append(content, thumb);
            dom.articleFeed.append(card);
        });
    }

    function syncClearButton() {
        dom.clearSearchBtn.hidden = dom.searchInput.value.trim() === "";
    }

    function resetAllFilters() {
        state.activeCategory = "For you";
        state.searchQuery = "";
        dom.searchInput.value = "";
        syncClearButton();
        renderAll();
    }

    function renderAll() {
        renderTrending();
        renderCategories();
        renderSidebarTopics();
        renderStaffPicks();
        renderFeed();
    }

    dom.searchInput.addEventListener("input", (event) => {
        state.searchQuery = event.target.value;
        syncClearButton();
        renderFeed();
    });

    dom.clearSearchBtn.addEventListener("click", () => {
        state.searchQuery = "";
        dom.searchInput.value = "";
        syncClearButton();
        dom.searchInput.focus();
        renderFeed();
    });

    dom.resetFiltersBtn.addEventListener("click", resetAllFilters);
    dom.emptyResetBtn.addEventListener("click", resetAllFilters);

    dom.themeToggleBtn.addEventListener("click", toggleTheme);
    dom.mobileThemeBtn.addEventListener("click", () => {
        toggleTheme();
        if (dom.mobileMenu) {
            dom.mobileMenu.open = false;
        }
    });

    dom.closeReaderBtn.addEventListener("click", closeReader);
    dom.readerModal.addEventListener("click", (event) => {
        if (event.target === dom.readerModal) {
            closeReader();
        }
    });

    dom.readerScrollBody.addEventListener("scroll", () => {
        const el = dom.readerScrollBody;
        const maxScroll = el.scrollHeight - el.clientHeight;
        const ratio = maxScroll > 0 ? (el.scrollTop / maxScroll) * 100 : 100;
        dom.readerProgressBar.style.width = `${Math.min(100, Math.max(0, ratio))}%`;
    });

    dom.readerClapBtn.addEventListener("click", () => {
        if (!state.activeReaderId) {
            return;
        }
        incrementClap(state.activeReaderId);
        const article = findArticleById(state.activeReaderId);
        if (article) {
            syncReaderActions(article);
            renderFeed();
        }
    });

    dom.readerBookmarkBtn.addEventListener("click", () => {
        if (!state.activeReaderId) {
            return;
        }
        toggleBookmark(state.activeReaderId);
        const article = findArticleById(state.activeReaderId);
        if (article) {
            syncReaderActions(article);
            renderCategories();
            renderFeed();
        }
    });

    dom.openWriterBtn.addEventListener("click", openWriter);
    dom.mobileWriterBtn.addEventListener("click", openWriter);
    dom.heroWriterBtn.addEventListener("click", openWriter);
    dom.closeWriterBtn.addEventListener("click", closeWriter);
    dom.cancelWriterBtn.addEventListener("click", closeWriter);
    dom.writerModal.addEventListener("click", (event) => {
        if (event.target === dom.writerModal) {
            closeWriter();
        }
    });
    dom.writerForm.addEventListener("submit", handlePublishStory);

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            if (!dom.readerModal.hidden) {
                closeReader();
            } else if (!dom.writerModal.hidden) {
                closeWriter();
            }
        }
    });

    applyTheme(state.theme);
    renderAll();
})();
