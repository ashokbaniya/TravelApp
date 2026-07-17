const express=require('express')
const router=express.Router()

const hotel=require('../controllers/hotel')
const upload=require('../middleware/upload')

router.get('/show',hotel.show)
router.post('/store', upload.single('avatar'), hotel.store)
router.post('/destroy',hotel.destroy)
router.post('/update',hotel.update)
router.post('/updateRoom',upload.single('avatar'),hotel.updateRoom)
router.post('/updateRating',upload.single('avatar'),hotel.updateRating)

module.exports=router