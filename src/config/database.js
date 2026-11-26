const mongoose = require('mongoose');


const connectDB = async () => {
    await mongoose.connect("mongodb+srv://rishikeshpawar551_db_user:admin@namastenode.e79xpse.mongodb.net/devTinder")
}

module.exports = connectDB;