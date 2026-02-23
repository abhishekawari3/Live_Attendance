const mongoose = require('mongoose');

const connectDB = async ()=>{
    try{
        await mongooose.connect(process.env.MONGO_URL, );
        console.log("connected to database successfully");
    } catch(err){
        console.log("error connecting to database", err);
    };
};

module.exports = connectDB();