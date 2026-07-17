'use strict';
const Hotel=require('../models/hotel');
const fs = require('fs')

// add  hotels to database
const store=(req, res, next) =>{
    let hotel=new Hotel({
        name:req.body.name,
        location:req.body.location,
        price_per_room:req.body.price_per_room,          
    })
    if(req.file){
        hotel.avatar=req.file.path
    }
    hotel.save()
    .then(response =>{
        res.json({
            message:'Accomodation added successfully'           
        })
    })
    .catch(error =>{
        res.json({
            message:'An error occured!'
        })
    })
}

//show list of hotels and homestays
const show=(req, res, next) =>{
    Hotel.find()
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

//delete specific hotel
const destroy=(req, res, next) =>{
    let hotel_id=req.body._id
    Hotel.findByIdAndRemove(hotel_id)
    .then(response =>{
        res.json({       
            message:'Hotel deleted successfully'          
        })
        fs.unlinkSync(response.avatar)
    })
    .catch(error =>{
        res.json({
            message:'An error occured!'
        })
    })
    
}

//update specific hotel
const update=(req, res, next) =>{
    let hotel_id=req.body._id
    let updatedData={
        name:req.body.name,
        accommodation_type:req.body.accommodation_type,
        location:req.body.location,
        no_of_room:req.body. no_of_room,
        available_room:req.body.available_room,
        rating:req.body.rating,
        price_per_room:req.body.price_per_room,
        no_of_rater:req.body.no_of_rater,
    }
    if(req.file){
        updatedData.avatar=req.file.path
    }   
    Hotel.findByIdAndUpdate(hotel_id,{$set:updatedData})
    .then(response =>{
        res.json({
            message:'Hotel updated successfully' 
        })
        fs.unlinkSync(response.avatar)       
    })
    .catch(error =>{
        res.json({
            message:'An error occured!'
        })
    })
}

//update number of room in hotels or homestays
const updateRoom=(req, res, next) =>{
    let hotel_id=req.body._id
    let updatedData={
        available_room:req.body.available_room,
    }
    Hotel.findByIdAndUpdate(hotel_id,{$set:updatedData})
    .then(response =>{
        res.json({
            message:'No of room updated successfully' 
        })
    })
    .catch(error =>{
        res.json({
            message:'An error occured!'
        })
    })
}

//update  hotel rating 
const updateRating=(req, res, next) =>{
    let hotel_id=req.body._id
    let updatedData={
        rating:req.body.rating,
    }
    Hotel.findByIdAndUpdate(hotel_id,{$set:updatedData})
    .then(response =>{
        res.json({
            message:'Rating updated successfully' 
        })
    })
    .catch(error =>{
        res.json({
            message:'An error occured!'
        })
    })
}


module.exports= {store, show, destroy, update,updateRoom, updateRating}