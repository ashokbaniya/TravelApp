const express=require('express')
const router=express.Router()

const booking=require('../controllers/booking')
const authenticate=require('../middleware/authenticate')


router.get('/show', booking.show)
router.get('/checkUserBooking', booking.checkUserBooking)
router.post('/store',booking.store)
module.exports=router