'use strict';
const Notification=require('../models/notification');

//show user  notification
const show=(req, res, next) =>{
    Notification.find()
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

//store user notification
const store=(req, res, next) =>{
    let notification=new Notification({
        user_id:req.body.user_id,
    })
    hotelBooking.save()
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

 //get user  specific notification
 const userSpecificNotification=(req, res, next) =>{
    let user_id=req.body._id
    Notification.find({$and:[{"specific_notification":true},{"user_id":user_id}]})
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

//get user General notification
const userGeneralNotification=(req, res, next) =>{
    let user_id=req.body._id
    Notification.find({$and:[{"general_notification":true},{"user_id":user_id}]})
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

module.exports= {show, store, userSpecificNotification, userGeneralNotification}