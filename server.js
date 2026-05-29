const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON requests and serve static files
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// POST API to handle form submissions
app.post('/api/submit', (req, res) => {
    const { name, email, message } = req.body;

    // Backend Form Validation
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    // Advanced Tip: This is where you would integrate a Database (like MongoDB or PostgreSQL)
    console.log('--- New Form Submission ---');
    console.log(`Name: ${name}\nEmail: ${email}\nMessage: ${message}`);
    console.log('---------------------------');

    // Send success response back to the frontend
    res.status(200).json({ success: true, message: 'Form Submitted Successfully' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running! View your app at http://localhost:${PORT}`);
});