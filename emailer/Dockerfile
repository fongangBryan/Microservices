FROM node:18-alpine
WORKDIR /app
RUN npm install amqplib
COPY . .
CMD ["node", "emailer.js"]