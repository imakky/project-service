const amqp = require("amqplib");

let channel;

const connectRabbitMQ = async () => {
  try {
    const connection = await amqp.connect(process.env.RABBITMQ_URL);
    channel = await connection.createChannel();
    await channel.assertQueue("activity_log");
    console.log("RabbitMQ connected");
  } catch (err) {
    console.error("RabbitMQ error", err);
  }
};

const sendToQueue = async (queue, msg) => {
  if (!channel) return;
  await channel.sendToQueue(queue, Buffer.from(JSON.stringify(msg)));
};

module.exports = { connectRabbitMQ, sendToQueue };
