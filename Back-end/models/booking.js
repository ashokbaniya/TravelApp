const mongoose=require('mongoose');
const Schema=mongoose.Schema

const booking=new Schema({
    hotel_id:{
        type:String,
        required:true
    },
    user_id:{
        type:String,
        required:true
    },
    start_date:{
        type:Date,
        
    },
    end_date:{
        type:Date,
            
    },
    no_of_room:{
        type:Number,
        required:true
    },
    paymentType:{
        type:String,
        required:true
    },
    amount:{
        type:Number,
        required:true
    }
},{timestamps:true})

const Booking=mongoose.model('Booking',booking)
module.exports=Booking