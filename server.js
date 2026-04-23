const express = require('express');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

// Serve all static files from the project root
app.use(express.static(__dirname));

// Fallback: any unknown route returns index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`✅  PureSoft server running at http://localhost:${PORT}`);
});