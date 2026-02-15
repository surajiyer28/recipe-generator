const mongoose = require('mongoose');

const Post = new mongoose.Schema({

        title:{
            type:String,
            required:true
        },
        description:{
            type:String,
            required:true
        },
        ingredients:{
            type:String,
            required:true
        },
        instructions:{
            type:String,
            required:true
        },
        author_name:{
            type:String,
            required:true
        },
        email:{
            type:String,
            required:true
        }



});

module.exports = mongoose.model("post",Post);