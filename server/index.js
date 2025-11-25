


const express = require('express');
const mongoose = require("mongoose");
const cors = require('cors');
const bodyParser = require('body-parser');
const userRoutes = require('./routes/userRoutes');  // Assuming you have a userRoutes file
//const { connectDb } = require('./routes/database/db');

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect('mongodb://localhost:27017/tourists')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));


app.use('/api/users', userRoutes);

app.listen(5000, () => {
  console.log('Server running on port 5000');
});




