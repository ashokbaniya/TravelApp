'use strict';
const express=require('express');
const mongoose=require('mongoose');
const morgan=require('morgan');
const bodyParser= require('body-parser');
const app=express();
const path=require('path');
require("dotenv").config();

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const uuid=require('uuid');


const UserRoute=require('./routes/user')
const UserAuthRoute=require('./routes/userAuth')
const PlaceRoute=require('./routes/place')
const HotelRoute=require('./routes/hotel')
const BookingRoute=require('./routes/booking')
const RatingRoute=require('./routes/userHotelRating')

mongoose.Promise=global.Promise
mongoose.connect('mongodb://localhost:27017/travelAppdb',{useNewUrlParser:true, UseUnifiedTopology:true});
const db=mongoose.connection;

db.on('error',(err)=>{
    console.log(err)
})

db.once('open',()=>{
    console.log('Database connection established')
})


app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }))
app.use(express.json());

const PORT=process.env.PORT||5000

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})

app.use('/uploads',express.static('uploads'))


app.use((req,res,next)=>{
    res.header("Access-Control-Allow-Origin","*");
    res.header(
        "Access-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept, Authorization " );
    if(req.method==='OPTIONS'){
        res.header('Access-Control-Allow-Methods', 'PUT','POST','DELETE','PATCH', 'GET')
        return res.status(200).json({});
    }
    next();
})

app.use('/api/user',UserRoute)
app.use('/api/userAuth',UserAuthRoute)
app.use('/api/place',PlaceRoute)
app.use('/api/hotel',HotelRoute)
app.use('/api/booking',BookingRoute)
app.use('/api/rating',RatingRoute)