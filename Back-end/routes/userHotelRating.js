const express=require('express')
const router=express.Router()

const userRating=require('../controllers/userHotelRating')
const authenticate=require('../middleware/authenticate')

router.get('/show',userRating.show)
router.post('/store',userRating.store)

module.exports=router