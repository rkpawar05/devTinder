const express = require('express'); // Import the Express library

const app = express();  // Create an instance of the Express application , we have created a app server using express

app.use("/", (req, res) => {
    res.send('Dashboard'); // Send a response for any incoming request
});

app.use("/test", (req, res) => {
    res.send('Hello From the Server'); // Send a response for any incoming request
});

app.use("/hello", (req, res) => {
    res.send('Hello Hello'); // Send a response for any incoming request
});

app.listen(7777, () => {
    console.log('Server is running on port 7777'); // Start the server and listen on port 7777
});