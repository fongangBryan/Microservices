const express = require('express');
const app = express();

app.get('/health', (req, res) => {
    res.json({ service: "Profile Service", status: "OK", host: process.env.HOSTNAME });
});

app.get('/:id', (req, res) => {
    res.json({ id: req.params.id, profile: "Utilisateur Lab", details: "Données de profile-db" });
});

app.listen(8082, () => console.log('Profile Service on port 8082'));