const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const db = 'mongodb://127.0.0.1:27017/jobtracker';
mongoose
  .connect(db)
  .then(() => console.log('MongoDB Connected...'))
  .catch((err) => console.log(err));

// Routes
app.get('/', (req, res) => {
  res.send('Health check: Server is running');
});

app.use('/api/jobs', require('./routes/jobs'));

const port = process.env.PORT || 5050;

app.listen(port, () => console.log(`Server started on port ${port}`));
