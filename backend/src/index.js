const express = require("express");
require("dotenv").config();

const app = express();

const port = process.env.PORT || 2000;

const startServer = async () => {
  try {
    app.listen(port, () => {
      console.log(`Server is running port number is ${port}`);
    });
  } catch (error) {
    console.error("Server is not running", error.message);
    process.exit(1);
  }
};

startServer();
