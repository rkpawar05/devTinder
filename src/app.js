const express = require('express'); // Import the Express library

const app = express();  // Create an instance of the Express application , we have created a app server using express


app.use("/user", (req, res) => {
    res.send('HAHAHAHAHAHAHAHAHAAA'); // Send a response for any incoming request
});

app.use("/test", (req, res) => {
    res.send('Hello From the Server'); // Send a response for any incoming request
});

app.get("/user", (req, res) => {
    res.send('Got the Data'); // Send a response for any incoming request
});

app.post("/user", (req, res) => {
    res.send('User created Successfully'); // Send a response for any incoming request
});

app.delete("/user", (req, res) => {
    res.send('User deleted Successfully'); // Send a response for any incoming request
});

app.use("/", (req, res) => {
    res.send('Dashboard'); // Send a response for any incoming request
});

app.listen(7777, () => {
    console.log('Server is running on port 7777'); // Start the server and listen on port 7777
});