//////////////////////////
// Imports
//////////////////////////

const path = require('path');
const express = require('express');
require('dotenv').config();

//////////////////////////
// Constants
//////////////////////////

const port = 8080;
const pathToFrontend = path.join(__dirname, '../frontend');
const app = express();

//////////////////////////
// Middleware/Controllers
//////////////////////////

const serveStatic = express.static(pathToFrontend);

app.use(serveStatic);

const getGifs = async (req, res) => {
  const apiKey = process.env.GIPHY_API_KEY;
  const searchTerm = req.query.q;

  let url;
  if (searchTerm) {
    url = `https://api.giphy.com/v1/gifs/search?q=${encodeURIComponent(searchTerm)}&limit=3&rating=g&api_key=${apiKey}`;
  } else {
    url = `https://api.giphy.com/v1/gifs/trending?limit=3&rating=g&api_key=${apiKey}`;
  }

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(503).json({ error });
  }
};

//////////////////////////
// Routes
//////////////////////////

app.get('/api/gifs', getGifs);

//////////////////////////
// Listener
//////////////////////////

app.listen(port, () => console.log(`listening at http://localhost:${port}`));