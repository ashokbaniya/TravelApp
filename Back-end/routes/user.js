const express=require('express')
const router=express.Router()

const userControllers=require('../controllers/user')
const authenticate=require('../middleware/authenticate')

router.get('/show', userControllers.show)
router.post('/index',userControllers.index)
router.post('/store',userControllers.store)
router.post('/update',userControllers.update)
router.post('/delete', userControllers.destroy)

module.exports=router