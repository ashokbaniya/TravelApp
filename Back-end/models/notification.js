const mongoose=require('mongoose');
const Schema=mongoose.Schema

const notification=new Schema({
    message:{
        type:String,
        required:true 
    },
    notified_date:{
        type:Date,
        required:true 
    },
    general_notification:{
        type:Boolean,
        default:false
    },
    specific_notification:{
        type:String,
        default:false 
    }
},{timestamps:true})

const Notification=mongoose.model('Notification',notification)
module.exports=Notification