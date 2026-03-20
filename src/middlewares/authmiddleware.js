//auth middleware to protect routes
const jwt = require('jsonwebtoken')

function authMiddleware(req,res,next){
    const authHeader = req.headers.authorization
    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(401).json({
            success:false,
            message:'Unauthorized'
        })
    }
    const token = authHeader.substring(7) // Remove 'Bearer ' prefix
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY)
        req.user = decoded
        next()
    }catch(err){
        return res.status(401).json({
            success:false,
            message:'Invalid or expired token'
        })
    }
}

module.exports = authMiddleware