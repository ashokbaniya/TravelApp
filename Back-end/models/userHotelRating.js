const mongoose=require('mongoose');
const Schema=mongoose.Schema

const userHotelRating=new Schema({
    rating:{
        type:Number,
        required:true
    },
    hotel_id:{
        type:String,
        required:true
    },
    user_id:{
        type:String,
        required:true
    }
},{timestamps:true})

const UserHotelRating=mongoose.model('UserHotelRating',userHotelRating)
module.exports=UserHotelRating