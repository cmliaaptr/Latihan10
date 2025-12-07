const express = require('express');
const app = express();
const port = 8001;
require('dotenv').config();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// Routes
const userRoutes = require('./routes/user.routes');
const productsRoutes = require('./routes/products.routes');
app.use('/api/users', userRoutes);
app.use('/api/products', productsRoutes);

const authRoutes = require('./routes/auth.routes');
app.use('/api/auth', authRoutes);