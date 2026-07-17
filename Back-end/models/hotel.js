const mongoose=require('mongoose');
const Schema=mongoose.Schema

const hotel=new Schema({
    name:{
        type:String,
        required:true
    },
    location:{
        type:String,
        required:true 
    },
    price_per_room:{
        type:Number,
        required:true 
    },
    avatar:{
        type:String,
        required:true         
    }
},{timestamps:true})

const Hotel=mongoose.model('Hotel',hotel)
module.exports=Hotel