
const mongoose = require("mongoose")

function connectDb(url){

    mongoose.connect(url).then(() => {
        console.log("mongoodB connected...");
        
    }).catch((err) => {
        console.log("MongoDB Connection Error",err);
        
    })
}

module.exports = connectDb