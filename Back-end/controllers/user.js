'use strict';
const User=require('../models/user');

//show the list of user
const show=(req, res, next) =>{
    User.find()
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


//show specific user
const index=(req, res, next) =>{
    let user_id=req.body._id
    User.findById(user_id)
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


// add  new user's
const store=(req, res, next) =>{
    let user=new User({
        first_name:req.body.first_name,
        last_name:req.body.last_name,
        email:req.body.email,
        is_admin:req.body.is_admin,
        phone:req.body.phone,
        password:req.body.password
    })
    user.save()
    .then(response =>{
        res.json({
            message:'User added successfully' 
        })
    })
    .catch(error =>{
        res.json({
            message:'An error occured!'
        })
    })
}

//update user's
const update=(req, res, next) =>{
    let user_id=req.body._id
    let updatedData={
        first_name:req.body.first_name,
        last_name:req.body.last_name,
        email:req.body.email,
        phone:req.body.phone,
        password:req.body.password 
    }
    User.findByIdAndUpdate(user_id,{$set:updatedData})
    .then(response =>{
        res.json({
            message:'User updated successfully' 
        })
    })
    .catch(error =>{
        res.json({
            message:'An error occured!'
        })
    })
}

// delete  user
const destroy=(req, res, next) =>{
    let user_id=req.body._id
    User.findByIdAndRemove(user_id)
    .then(response =>{
        res.json({
            message:'User deleted successfully' 
        })
    })
    .catch(error =>{
        res.json({
            message:'An error occured!'
        })
    })
}
module.exports={
    index, show, store, update, destroy
}

