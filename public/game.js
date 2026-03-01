let currentUsername = localStorage.getItem('social_username');
let isFetching = false;

if (currentUsername) {
    hideLogin();
    loadPosts();
}

function setUser() {
    const input = document.getElementById('user-input').value.trim();
    if (input.length < 3) return alert("Adın çok kısa!");
    currentUsername = input.startsWith('@') ? input : '@' + input;
    localStorage.setItem('social_username', currentUsername);
    hideLogin();
    loadPosts();
}

function hideLogin() {
    document.getElementById('login-overlay').style.display = 'none';
    document.getElementById('display-username').innerText = currentUsername;
}

function logout() {
    localStorage.removeItem('social_username');
    location.reload();
}

function clearLocalFeed() {
    document.getElementById('feed').innerHTML = '<p style="text-align:center; color:gray;">Ekran temizlendi...</p>';
}

async function loadPosts() {
    if (isFetching) return;
    isFetching = true;
    try {
        const res = await fetch('/api/posts');
        const posts = await res.json();
        const feed = document.getElementById('feed');
        
        if (Array.isArray(posts)) {
            let html = '';
            posts.forEach(post => {
                html += `
                    <div class="post">
                        <div class="post-header">
                            <span class="post-user">${post.username}</span>
                            <span class="post-time">${post.timestamp}</span>
                        </div>
                        <div class="post-content">${post.content}</div>
                    </div>`;
            });
            feed.innerHTML = html;
        }
    } catch (err) {
        console.error("Yüklenemedi...");
    } finally {
        isFetching = false;
    }
}

async function sendPost() {
    const input = document.getElementById('post-input');
    const content = input.value.trim();
    if (!content) return;

    await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: currentUsername, content: content })
    });
    input.value = '';
    loadPosts();
}

// 1 Saniyede bir otomatik yenileme
setInterval(loadPosts, 1000);