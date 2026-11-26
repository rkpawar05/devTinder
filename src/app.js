const express = require('express'); // Import the Express library
const connectDB = require('./config/database'); // Import the Database for mongoose connection
const app = express();  // Create an instance of the Express application , we have created a app server using express
const User = require('./models/user'); // Import the User model
app.post("/signup", async (req, res) => {
    const user = new User({
        firstName: "Virat",
        lastName: "kohli",
        emailId: "virat.kohli@example.com",
        password: "cricket123",
    })
    try {
        await user.save();
        res.send("User Created Successfully");
    }
    catch (err) {
        res.status(400).send("Error Sending User", err.message);
    }

})

connectDB()
    .then(() => {
        console.log("Database Connection Established Successfully");
        app.listen(7777, () => {
            console.log('Server is running on port 7777'); // Start the server and listen on port 7777
        });
    }).catch((err) => {
        console.error("Error connecting to MongoDB:", err);
    });