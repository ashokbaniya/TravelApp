const express=require('express')
const router=express.Router()

const place=require('../controllers/place')
const upload=require('../middleware/upload')
const authenticate=require('../middleware/authenticate')

router.get('/show', place.show)
router.post('/store', upload.single('avatar'), place.store)
router.post('/destroy', place.destroy)
router.post('/update', upload.single('avatar'),place.update)
module.exports=router