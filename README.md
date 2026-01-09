# Valorant Agent Randomizer

This project is a web application that displays a random Valorant agent with their portrait and background, styled with a modern Valorant-inspired theme. It uses Node.js, Express, EJS, and Axios to fetch agent data from the Valorant API and render it dynamically.

## Features

- Fetches agent data from the official Valorant API
- Displays a random agent each time the page loads
- Shows agent name, portrait, and background
- Stylish, responsive UI inspired by Valorant's design

## How to Run

1. Clone or download this repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node index.js
   ```
4. Open your browser and go to `http://localhost:3000`

## Project Structure

- `index.js` – Main server file
- `public/` – Static assets (CSS, images)
- `views/` – EJS templates

## Dependencies

- express
- ejs
- axios

## API Reference

- [Valorant API](https://valorant-api.com/v1/agents)

---
