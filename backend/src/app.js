const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const contentRoutes = require('./routes/content');
const publishRoutes = require('./routes/publish');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use('/api/content', contentRoutes);
app.use('/api/publish', publishRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});