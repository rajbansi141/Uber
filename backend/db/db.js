const mongoose = require('mongoose');


//connectiong to DB
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_URI);
        console.log('Database connected');
    } catch (error) {
        console.log(error);
        // process.exit(1);
    }
}

module.exports = connectDB;