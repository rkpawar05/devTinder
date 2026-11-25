const express = require('express'); // Import the Express library

const app = express();  // Create an instance of the Express application , we have created a app server using express
const { adminAuth, userAuth } = require('./middlewares/auth.js');

app.use("/admin", adminAuth);

app.use("/user", userAuth, (req, res) => {
    res.send("User Data Send")
});

app.post("/user/login", (req, res) => {
    res.send("User is Logged In");
})

app.get("/admin/getAllData", (req, res, next) => {
    res.send("All Data is being fetched");
});

app.get("/admin/deleteUser", (req, res, next) => {
    res.send("Deleted A User");
})

app.listen(7777, () => {
    console.log('Server is running on port 7777'); // Start the server and listen on port 7777
});
