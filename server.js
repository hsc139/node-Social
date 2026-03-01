const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const DB_FILE = path.join(__dirname, 'posts.json');

// Güvenli Dosya Okuma Fonksiyonu
function readPosts() {
    try {
        if (!fs.existsSync(DB_FILE)) return [];
        const data = fs.readFileSync(DB_FILE, 'utf8');
        return data ? JSON.parse(data) : [];
    } catch (e) { 
        console.error("Dosya okuma hatası, boş liste dönülüyor.");
        return []; 
    }
}

// Tüm mesajları getir
app.get('/api/posts', (req, res) => {
    res.json(readPosts());
});

// Yeni mesaj paylaş
app.post('/api/posts', (req, res) => {
    const { username, content } = req.body;
    if (!username || !content) return res.status(400).send("Eksik veri");

    const posts = readPosts();
    const newPost = {
        id: Date.now(),
        username,
        content,
        timestamp: new Date().toLocaleString('tr-TR')
    };
    posts.unshift(newPost);
    fs.writeFileSync(DB_FILE, JSON.stringify(posts, null, 2));
    res.status(201).json(newPost);
});

app.listen(PORT, () => {
    console.log(`-----------------------------------------`);
    console.log(`🚀 Sosyal Medya: http://localhost:${PORT}`);
    console.log(`-----------------------------------------`);
});