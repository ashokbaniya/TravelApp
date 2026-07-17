const express=require('express')
const router=express.Router()

const userAuthControllers=require('../controllers/userAuth')

router.post('/register',userAuthControllers.register)
router.post('/login',userAuthControllers.login)

module.exports=router