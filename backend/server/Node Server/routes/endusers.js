const express = require('express');
const router = express.Router();
const Endusers = require("../models/Endusers");
const mongoose = require('mongoose');
require("dotenv").config();

//@route get /enduser/:school_id
//@desc get user lists based on school school_id

router.get('/:email',async (req,res) => {
    try{
        let user = await Endusers.findOne({ email: req.params.email })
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


//@route post /enduser/add
//@desc adds user list based on school id(adds to exisiting or creates new school id)

router.post("/add",async(req,res) => {
    const {name,password,email} = req.body;
    const params = new Endusers({
        name,
        password,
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

//@route post /enduser/update
//@desc update user details
router.post('/update', async (req, res) => {
    
    const {name,password,email} = req.body;
   
    try{
        const data = await Endusers.findOneAndUpdate({email:email}, req.body, { new: true });     
        if (data) {
            res.status(200).send({ "Message": " User data updated sucessfully" });
        } else {
            res.status(400).send({ "Message": "Error updating User data" });
        }
    }
    catch(err){
        res.send({message:err});
    }

});

//@route delete /enduser/:id
//@desc delete user details
//----------------------> Not working check later
router.delete('/:name', async (req, res) => {
    try {
        
        let data = await Endusers.findOneAndRemove({name: req.params.name});
        if (data) {
            res.status(200).send({ "Message": "User data deleted sucessfully" });
        } else {
            res.status(400).send({ "Message": "Error deleting user data" });
        }
    }
    catch (err) {
        res.status(500).send(err);
    }
});


//@route post /enduser/login
//@desd login User
router.post('/login', async (req, res) => {
    let { email,password } = req.body;
    try {
        let data = await Endusers.findOne({ email: email, password: password });       
        if (data) {
           
            res.status(200).send({"Data":data, "Message": "User Logged in sucessfully" });
        } else {
            res.status(400).send({ "Message": "User Credentials incorrect" });
        }
    }
    catch (err) {
        res.status(500).send(err);
    }

});


module.exports = {
    router: router
}