document.addEventListener('DOMContentLoaded', () => {
    // State
    let allEntries = [];
    let activeTag = 'All';
    let searchQuery = '';
    let selectedEntry = null;

    // DOM Elements
    const refreshBtn = document.getElementById('refresh-btn');
    const refreshSpinner = document.getElementById('refresh-spinner');
    const refreshText = document.getElementById('refresh-text');
    const lastUpdated = document.getElementById('last-updated');
    const searchInput = document.getElementById('search-input');
    const tagFilters = document.getElementById('tag-filters');
    const feedContainer = document.getElementById('feed-container');
    const notesCount = document.getElementById('notes-count');

    // Modal DOM Elements
    const tweetModal = document.getElementById('tweet-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const tweetSourceTitle = document.getElementById('tweet-source-title');
    const tweetSourceDate = document.getElementById('tweet-source-date');
    const tweetTextarea = document.getElementById('tweet-textarea');
    const charCount = document.getElementById('char-count');
    const copyTweetBtn = document.getElementById('copy-tweet-btn');
    const publishTweetBtn = document.getElementById('publish-tweet-btn');
    const toast = document.getElementById('toast');

    // Initial Fetch
    fetchReleaseNotes();

    // Event Listeners
    refreshBtn.addEventListener('click', () => {
        fetchReleaseNotes();
    });

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderEntries();
    });

    tagFilters.addEventListener('click', (e) => {
        if (e.target.classList.contains('pill-btn')) {
            document.querySelectorAll('.pill-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            activeTag = e.target.getAttribute('data-tag');
            renderEntries();
        }
    });

    closeModalBtn.addEventListener('click', closeTweetModal);
    tweetModal.addEventListener('click', (e) => {
        if (e.target === tweetModal) closeTweetModal();
    });

    tweetTextarea.addEventListener('input', updateCharCount);

    copyTweetBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(tweetTextarea.value).then(() => {
            showToast('Tweet copied to clipboard!');
        });
    });

    publishTweetBtn.addEventListener('click', () => {
        const text = encodeURIComponent(tweetTextarea.value);
        const twitterUrl = `https://twitter.com/intent/tweet?text=${text}`;
        window.open(twitterUrl, '_blank', 'width=600,height=400');
    });

    // Fetch Release Notes Function
    function fetchReleaseNotes() {
        setLoadingState(true);

        fetch('/api/release-notes')
            .then(res => res.json())
            .then(data => {
                setLoadingState(false);
                if (data.status === 'success') {
                    allEntries = data.entries || [];
                    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                    lastUpdated.querySelector('.status-text').textContent = `Updated at ${timeStr}`;
                    renderEntries();
                    showToast(`Successfully fetched ${allEntries.length} updates`);
                } else {
                    showError(data.message || 'Failed to load release notes.');
                }
            })
            .catch(err => {
                setLoadingState(false);
                showError('Network error while fetching release notes.');
                console.error(err);
            });
    }

    function setLoadingState(isLoading) {
        if (isLoading) {
            refreshSpinner.classList.add('spinning');
            refreshBtn.disabled = true;
            refreshText.textContent = 'Fetching...';
            feedContainer.innerHTML = `
                <div class="skeleton-loader">
                    <div class="skeleton-card"></div>
                    <div class="skeleton-card"></div>
                    <div class="skeleton-card"></div>
                </div>
            `;
        } else {
            refreshSpinner.classList.remove('spinning');
            refreshBtn.disabled = false;
            refreshText.textContent = 'Refresh Feed';
        }
    }

    // Render Entries
    function renderEntries() {
        const filtered = allEntries.filter(entry => {
            const matchesSearch = !searchQuery || 
                entry.title.toLowerCase().includes(searchQuery) || 
                entry.plain_summary.toLowerCase().includes(searchQuery);

            const matchesTag = activeTag === 'All' || entry.tags.includes(activeTag);

            return matchesSearch && matchesTag;
        });

        notesCount.textContent = filtered.length;

        if (filtered.length === 0) {
            feedContainer.innerHTML = `
                <div class="note-card" style="text-align: center; padding: 40px;">
                    <h3 style="color: var(--text-muted); margin-bottom: 8px;">No updates found</h3>
                    <p style="color: var(--text-dim);">Try adjusting your search query or tag filter.</p>
                </div>
            `;
            return;
        }

        feedContainer.innerHTML = filtered.map(entry => {
            const tagBadges = entry.tags.map(t => {
                const tagClass = `tag-${t.toLowerCase()}`;
                return `<span class="tag-badge ${tagClass}">${t}</span>`;
            }).join('');

            return `
                <article class="note-card" data-id="${entry.id}">
                    <div class="card-header">
                        <div class="card-title-group">
                            <div class="card-meta">
                                <span class="date-tag">${entry.published}</span>
                                <div class="tags-list">${tagBadges}</div>
                            </div>
                            <h2 class="card-title">
                                <a href="${entry.link}" target="_blank" rel="noopener">${escapeHtml(entry.title)}</a>
                            </h2>
                        </div>
                    </div>

                    <div class="card-body">
                        ${entry.content}
                    </div>

                    <div class="card-actions">
                        <button class="btn btn-twitter btn-sm tweet-btn" onclick="openTweetModalForId('${entry.id}')">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                            </svg>
                            Tweet Update
                        </button>
                        <button class="btn btn-secondary btn-sm" onclick="copyNoteLink('${entry.link}')">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                            </svg>
                            Copy Link
                        </button>
                    </div>
                </article>
            `;
        }).join('');
    }

    // Tweet Modal Handlers
    window.openTweetModalForId = (id) => {
        selectedEntry = allEntries.find(e => e.id === id);
        if (!selectedEntry) return;

        tweetSourceTitle.textContent = selectedEntry.title;
        tweetSourceDate.textContent = selectedEntry.published;

        // Build default tweet draft
        let textSnippet = selectedEntry.plain_summary;
        if (textSnippet.length > 160) {
            textSnippet = textSnippet.substring(0, 157) + '...';
        }

        const draft = `🚀 BigQuery Update (${selectedEntry.published}):\n${selectedEntry.title}\n\n${textSnippet}\n\n#BigQuery #GoogleCloud #DataEngineering\n${selectedEntry.link}`;
        
        tweetTextarea.value = draft;
        updateCharCount();
        tweetModal.classList.remove('hidden');
    };

    function closeTweetModal() {
        tweetModal.classList.add('hidden');
    }

    function updateCharCount() {
        const len = tweetTextarea.value.length;
        charCount.textContent = `${len} / 280`;

        if (len > 280) {
            charCount.className = 'char-count exceeded';
            publishTweetBtn.disabled = true;
        } else if (len > 240) {
            charCount.className = 'char-count warning';
            publishTweetBtn.disabled = false;
        } else {
            charCount.className = 'char-count';
            publishTweetBtn.disabled = false;
        }
    }

    window.copyNoteLink = (link) => {
        navigator.clipboard.writeText(link).then(() => {
            showToast('Link copied to clipboard!');
        });
    };

    function showError(msg) {
        feedContainer.innerHTML = `
            <div class="note-card" style="border-color: rgba(248, 113, 113, 0.4);">
                <h3 style="color: #F87171; margin-bottom: 8px;">Error Fetching Release Notes</h3>
                <p style="color: var(--text-muted);">${escapeHtml(msg)}</p>
                <button class="btn btn-primary btn-sm" style="margin-top: 14px;" onclick="fetchReleaseNotes()">Try Again</button>
            </div>
        `;
    }

    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.remove('hidden');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    }

    function escapeHtml(str) {
        if (!str) return '';
        return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
    }
});
