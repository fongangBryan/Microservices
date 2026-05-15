const express = require('express');
const amqp = require('amqplib');
const app = express();

const RABBITMQ_URL = `amqp://${process.env.BROKER_HOST || 'rabbitmq'}`;

async function sendToQueue(msg) {
    try {
        const conn = await amqp.connect(RABBITMQ_URL);
        const channel = await conn.createChannel();
        await channel.assertQueue('auth_queue');
        channel.sendToQueue('auth_queue', Buffer.from(msg));
        console.log("Message envoyé à RabbitMQ");
    } catch (err) { console.error("Erreur RabbitMQ:", err); }
}

app.get('/health', (req, res) => {
    res.json({ service: "Auth Service", status: "OK", host: process.env.HOSTNAME });
});

app.post('/login', (req, res) => {
    sendToQueue("Nouvelle connexion détectée");
    res.json({ message: "Login réussi et notifié" });
});

app.listen(8081, () => console.log('Auth Service on port 8081'));