'use strict';
const Place=require('../models/place');
const fs = require('fs')

// add place to database
const store=(req, res, next) =>{
    let place=new Place({
        name:req.body.name,
        location:req.body.location,
        description:req.body.description     
    })
    if(req.file){
        place.avatar=req.file.path
    }
    place.save()
    .then(response =>{
        res.json({
            message:'Place added successfully'           
        })
    })
    .catch(error =>{
        res.json({
            message:'An error occured!'
        })
    })
}

//show list of places
const show=(req, res, next) =>{
    Place.find()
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

//delete specific place
const destroy=(req, res, next) =>{
    let place_id=req.body._id
    Place.findByIdAndRemove(place_id)
    .then(response =>{
        res.json({       
            message:'place deleted successfully'          
        })
        fs.unlinkSync(response.avatar)
    })
    .catch(error =>{
        res.json({
            message:'An error occured!'
        })
    })    
}

const update=(req, res, next) =>{
    let place_id=req.body._id
    let updatedData={
        name:req.body.name,
        location:req.body.location,
        description:req.body.description   
    }
    if(req.file){
        updatedData.avatar=req.file.path
    }   
    Place.findByIdAndUpdate(place_id,{$set:updatedData})
    .then(response =>{
        res.json({
            message:'place updated successfully' 
        })
        fs.unlinkSync(response.avatar)       
    })
    .catch(error =>{
        res.json({
            message:'An error occured!'
        })
    })
}
module.exports= {store, show, destroy, update}