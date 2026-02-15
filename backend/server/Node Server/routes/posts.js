const express = require('express');
const router = express.Router();
const Posts = require("../models/Posts");
const mongoose = require('mongoose');
require("dotenv").config();

//Get all Posts data ----> /post/getall
router.get('/getall',async (req,res) => {
    try{
        let user = await Posts.find()
        if (user){
            res.json(user);
        }
        else {
            res.status(204).send();
        }
    } catch (err) {
        res.status(500).send(err);
    }
    
});


//@route post /post/add
//@desc adds user list based on school id(adds to exisiting or creates new school id)

router.post("/add",async(req,res) => {
    const {title,description,ingredients,instructions,author_name,email} = req.body;
    const params = new Posts({
        title,
        description,
        ingredients,
        author_name,
        instructions,
        email
    });

    try{
        await params.save();
        res.status(200).send(params);
    }
    catch(err){
        res.send({message:err});
    }

});

//@route post /post/update
//@desc update post details
router.post('/update', async (req, res) => {
    
    const {title,description,ingredients,author_name, instructions,email} = req.body;
   
    try{
        const data = await Posts.findOneAndUpdate({title:title}, req.body, { new: true });     
        if (data) {
            res.status(200).send({ "Message": " Post data updated sucessfully" });
        } else {
            res.status(400).send({ "Message": "Error updating Post data" });
        }
    }
    catch(err){
        res.send({message:err});
    }

});

//@route delete /post/delete/:title
//@desc delete post details
//----------------------> Not working check later

router.delete('/delete/:title', async (req, res) => {
    try {
        
        let data = await Posts.findOneAndRemove({title: req.params.title});
        if (data) {
            res.status(200).send({ "Message": "Post data deleted sucessfully" });
        } else {
            res.status(400).send({ "Message": "Post deleting user data" });
        }
    }
    catch (err) {
        res.status(500).send(err);
    }
});





module.exports = {
    router: router
}