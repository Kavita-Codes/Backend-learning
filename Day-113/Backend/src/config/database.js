const mongoose = require("mongoose");


async function connectToDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("database connected")
    })
    .catch(err => {
        console.log("database error",err)
    })
}

module.exports = connectToDB;