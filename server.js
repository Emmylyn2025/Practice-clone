require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();

//Connect to database
mongoose.connect(process.env.mongoDbConn).then(() => {
  console.log('Database connection successful');
}).catch((error) => {
  console.log('error while connecting to database', error);
});

const PORT = process.env.PORT;

//Start server
app.listen(PORT, () => {
  console.log(`Server is running at ${PORT}`);
});