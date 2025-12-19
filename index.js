require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');

const app = express();
const port = 3000;

// Connect to database
connectDB();

app.get('/', (req, res) => {
  res.send('Hello World');
});


app.use(express.json());
app.use('/api',productRoutes);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
