const mongoose = require("mongoose");

async function connectDB() {
  try{
    await mongoose.connect(process.env.MONGO_URI)
    console.log('Server connected to DB');
  }catch(err){
    console.error('ERROR connecting to DB: ', err.message)
    process.exit(1)
  }
}

module.exports = connectDB;
