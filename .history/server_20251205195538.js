require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
app.use(cors());

const BEARER_TOKEN = process.env.BEARER_TOKEN;
if (!BEARER_TOKEN) {
  console.warn('Warning: BEARER_TOKEN not set. Add it to a .env file or set the environment variable.');
}

app.get('/api/search', async (req, res) => {
  const q = req.query.q || 'from:TwitterDev -is:retweet';
  if (!BEARER_TOKEN) {
    return res.status(500).json({ error: 'BEARER_TOKEN not configured on server.' });
  }

  const url = `https://api.twitter.com/2/tweets/search/recent?query=${encodeURIComponent(q)}&tweet.fields=created_at,author_id&expansions=author_id&user.fields=username,name,profile_image_url&max_results=10`;

  try {
    const r = await fetch(url, {
      headers: {
        Authorization: `Bearer ${BEARER_TOKEN}`,
      },
    });

    const data = await r.json();
    if (!r.ok) {
      return res.status(r.status).json(data);
    }

    return res.json(data);
  } catch (err) {
    console.error('Twitter API proxy error:', err);
    return res.status(500).json({ error: 'Proxy request failed' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
