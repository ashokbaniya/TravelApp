'use strict';
const User=require('../models/user')
const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')
 
const register=(req,res, next)=>{
    bcrypt.hash(req.body.password, 10, function(err, hashedPass){
        if(err){
            res.json({
                error:err
            })
        }
        let user= new User({
            first_name:req.body.first_name,
            last_name:req.body.last_name,
            email:req.body.email,
            phone:req.body.phone,
            password:hashedPass
            
        })
        user.save()
        .then(user =>{
            res.json({
                message:'User Added Successfully !'
            })
        })
        .catch(error =>{
         res.json({
             message:'An error Occured!'       
         })
        })
    })   
}

const login=(req,res, next)=>{
    var first_name=req.body.user_name
    var password=req.body.password
    
    User.findOne({$or:[{email:first_name},{phone:first_name}]})
    .then(user=>{
        if(user){
            bcrypt.compare(password, user.password, function(err, result) {
                if(password==user.password){
                    result=true
                }
                if(err){
                    res.json({
                        error:err
                    })
                }
                if(result){
                    let token=jwt.sign({first_name:user.first_name},'AZDFGH($67',{expiresIn:'1h'})
                    let _id=user._id
                    let is_admin=user.is_admin
                    let user_name=user.first_name
                    res.json({
                        message:'login successfull',
                        token,
                        _id,
                        is_admin,
                        user_name
                    })
                }
                else{
                    res.json({
                        message:'password doesnot match'
                    })
                }
            })

        }
        else{
            res.json({
                message:'no user found!'
            })
        }
    })
}

module.exports={
    register,  login
}
