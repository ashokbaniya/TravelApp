'use strict';
const HotelRating=require('../models/userHotelRating');

//show user hotel rating list
const show=(req, res, next) =>{
    HotelRating.find()
    .then(response =>{
        res.json({
            response     
        })
    })
    .catch(error =>{
        res.json({
            message:'An error occured!'
        })
    })
}

//store user hotel rating
const store=(req, res, next) =>{
    let hotelRating=new HotelRating({
        rating:req.body.rating,
        hotel_id:req.body.hotel_id,
        user_id:req.body.user_id,
    })
    hotelRating.save()
    .then(response =>{
        res.json({
            message:'Rating added successfully' 
        })
    })
    .catch(error =>{
        res.json({
            message:'An error occured!'
        })
    })
}

module.exports= {show , store}