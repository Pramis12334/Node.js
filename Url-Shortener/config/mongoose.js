const mongoose = require('mongoose');

mongoose
.connect("mongodb://127.0.0.1:27017/urlShortener")
.then(console.log("MongoDB is connected"))
.catch((err)=>(console.log(err)));


const urlSchema= mongoose.Schema(
);
module.exports= mongoose.model('url',urlSchema);