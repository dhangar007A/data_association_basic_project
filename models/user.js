const mongoose = require("mongoose")

mongoose.connect(process.env.DATABASE_URL)

const userschema = mongoose.Schema({
    username: String,
    email: String,
    age: Number,
    posts: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "post"
    }]
})

module.exports = mongoose.model('user', userschema)