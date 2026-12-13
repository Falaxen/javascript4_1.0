'use strict';

const express = require('express');
const app = express();

app.use(express.json());

// define endpoint for exercise 1 here
// Com4_1_1
app.get('/math/circle/:r', (req, res) => {
  const r = Number(req.params.r);

  if (Number.isNaN(r) || r < 0) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  const area = (Math.PI * r * r).toFixed(2);
  const circumference = (2 * Math.PI * r).toFixed(2);

  res.json({
    area,
    circumference
  });
});

// Com4_1_2
app.get('/math/rectangle/:width/:height', (req, res) => {
  const width = Number(req.params.width);
  const height = Number(req.params.height);

  if (Number.isNaN(width) || Number.isNaN(height) || width < 0 || height < 0) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  const area = width * height;
  const perimeter = 2 * (width + height);

  res.json({
    area,
    perimeter
  });
});

//TODO3


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});