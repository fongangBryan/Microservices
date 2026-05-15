FROM node:18-alpine
WORKDIR /app
RUN npm install express amqplib mysql2
COPY . .
EXPOSE 8081
CMD ["node", "auth.js"]