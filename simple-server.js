const express = require('express');
const path = require('path');

const app = express();
const PORT = 9999;

// Middleware
app.use(express.static('public'));
app.use(express.json());

// Basic API endpoints for testing
app.post('/api/auth/register', (req, res) => {
    res.json({ 
        success: true, 
        message: 'Registration successful!',
        token: 'demo-token-123',
        user: { name: req.body.name, email: req.body.email }
    });
});

app.post('/api/auth/login', (req, res) => {
    res.json({ 
        success: true, 
        message: 'Login successful!',
        token: 'demo-token-123',
        user: { name: 'Demo User', email: req.body.email }
    });
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`✅ PAX AI Server running at http://localhost:${PORT}`);
    console.log(`🌐 Open your browser and go to: http://localhost:${PORT}`);
});