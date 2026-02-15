const express = require('express');
const mongoose = require('mongoose');
require("dotenv").config();
const Users = require("./models/Users");
const cors = require('cors');
const app = express();
const router = express.Router();
const endusers = require('./routes/endusers')
const posts = require('./routes/posts')
// const passport = require('passport');
// const GoogleStrategy = require('passport-google-oauth20').Strategy;
// const session = require('express-session');

// app.use(session({secret:'cats'}));
// app.use(passport.initialize());
// app.use(passport.session());

app.use(express.json());

app.use(cors());

const connectDB = async () => {
    try {
        const connOpts = { useNewUrlParser: true, useUnifiedTopology: true };
        if (mongoose.version.startsWith('5.')) {
            connOpts.useCreateIndex = true;
            connOpts.useFindAndModify = false;
        }
        await mongoose.connect(process.env.DB_CONNECTION_STRING || 'mongodb://localhost:27017/rasoi', connOpts);
        console.log("Connected to the database");
    } catch (err) {
        console.log("DB connection error:", err.message);
    }
};

connectDB();

app.get("/",(req,res) => {
    res.send('<a href = "/auth/google"> Login with google</a>');
});

// const isLoggedIn = (req,res,next) => {
//     req.user ? next():res.sendStatus(401);
// };

// app.get("/auth/google",
//     passport.authenticate('google',{scope:['email','profile']})
// );

// app.get("/google/callback",
//     passport.authenticate('google',{
//         successRedirect:'/protected',
//         fauilureRedirect:'/auth/failure',
//         })
// );

// app.get("/auth/failure", (req,res) => {
//     res.send("Something went wrong");
// });

// passport.use(new GoogleStrategy({
//     clientID: process.env.GOOGLE_CLIENT_ID,
//     clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//     callbackURL: "http://localhost:3000/google/callback",
//     passReqToCallback:true
// },
//     (request,accessToken,refreshToken,profile,done) => {
        
//             return done(null,profile);
        
//     }
// ));

// passport.serializeUser((user,done) => {
//     done(null,user);
// });

// passport.deserializeUser((user,done) => {
//     done(null,user);
// });

// app.get("/protected",isLoggedIn, (req,res) => {
    
//     res.send(req.user);
// });

// app.get('/users/:name', async (req, res) => {
//     try {
//         let data = await Users.findOne({ name: req.params.name });
//         if (data) {
//             res.json(data);
//         }
//         else {
//             res.status(204).send();
//         }

//     } catch (err) {
//         res.status(500).send(err);
//     }
// });

// app.post("/createuser", async (req,res) => {
//     try{
//         const myUser = new Users(req.body)
//         await myUser.save();
//         res.send(myUser);
//     }
//     catch(err){
//         res.send({message:err});
//     }
// });

app.use("/enduser",endusers.router)
app.use("/post",posts.router)

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log("API server listening on port", PORT);
});