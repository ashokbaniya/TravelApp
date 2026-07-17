const mongoose=require('mongoose');
const Schema=mongoose.Schema

const place=new Schema({
    name:{
        type:String,
        required:true
    },
    location:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    avatar:{
        type:String,
        required:true
    }
},{timestamps:true})

const Place=mongoose.model('Place',place)
module.exports=Place