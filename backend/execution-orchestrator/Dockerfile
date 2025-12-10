FROM node:18-slim

WORKDIR /app

COPY package.json .
RUN npm install

# Install Playwright browsers (deps only)
RUN npx playwright install-deps
RUN npx playwright install

COPY . .

CMD ["npm", "start"]
