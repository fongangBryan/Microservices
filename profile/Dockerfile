FROM node:18-alpine
WORKDIR /app
RUN npm install express pg amqplib
COPY . .
EXPOSE 8082
CMD ["node", "profile.js"]