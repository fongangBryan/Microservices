const amqp = require('amqplib');
const RABBITMQ_URL = `amqp://${process.env.BROKER_HOST || 'rabbitmq'}`;

async function consume() {
    try {
        const conn = await amqp.connect(RABBITMQ_URL);
        const channel = await conn.createChannel();
        await channel.assertQueue('auth_queue');
        console.log("Emailer prêt, en attente de messages...");
        
        channel.consume('auth_queue', (msg) => {
            console.log(`[Emailer] Envoi d'un email pour : ${msg.content.toString()}`);
            channel.ack(msg);
        });
    } catch (err) { console.error("Erreur Emailer:", err); }
}
consume();