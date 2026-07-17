const jwt=require("jsonwebtoken");

const authenticate=(req, res, next) => {
    try{
        const token=req.headers.authorization.split(' ')[1]
        const decode=jwt.verify(token,'AZDFGH($67')
        req.user=decode
        next()
    }
    catch{
        res.json({
            message:"authentication failed!"
        })
    }
}


module.exports=authenticate