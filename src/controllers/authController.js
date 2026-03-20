const userModel = require('../models/user.model')
const emailService = require('../services/email.service')
const jwt = require('jsonwebtoken')

const authMiddleware = require('../middlewares/authmiddleware')


/**
 * @desc Register a new user
 * @route POST /api/auth/register
 * @access Public
 */

async function userRegisterController(req,res){
    try{
        const {username,email,password} = req.body

        const isExistingEmail = await userModel.findOne({
            $or:[
                {email},
                {username}
            ]
        })
        if(isExistingEmail){
            return res.status(400).json({
                success:false,
                message:'Email or username already exists'
            })
        }

        const user = await userModel.create({
            username,
            email,
            password,
        })

        const token = jwt.sign({id:user._id},process.env.JWT_SECRET_KEY,{expiresIn:'1d'})

        // store verification token
        user.emailVerificationToken = token
        user.emailVerificationTokenExpires = Date.now() + 24*60*60*1000 // 24 hours
        await user.save()


        const verifyURL = `http://localhost:3000/api/auth/verify-email?token=${token}`

        await emailService.sendRegistrationEmail(email,username)

        await emailService.sendVerificationEmail(email,username,verifyURL)  

        res.status(201).json({
            success:true,
            message:'User registered successfully. Please check your email to verify your account.',
            token
        })
        
    }catch(err){
        console.error('Error in userRegisterController:', err);
        res.status(500).json({
            success:false,
            message:'Internal Server Error'
        })
    }       
}

/**
 * @desc Verify user's email address
 * @route GET /api/auth/verify-email
 * @access Public
 */
async function verifyEmailController(req,res){
    try{
        const {token} = req.query
        const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY)
        const user = await userModel.findById(decoded.id)
        if(!user){
            return res.status(400).json({
                success:false,
                message:'Invalid verification token'
            })
        }
        if(user.isVerified){
            return res.status(400).json({
                success:false,
                message:'Email is already verified'
            })
        }

        if(user.emailVerificationToken !== token || user.emailVerificationTokenExpires < Date.now()){
            return res.status(400).json({
                success:false,
                message:'Verification token is invalid or has expired'
            })
        }

        user.isVerified = true
        user.emailVerificationToken = undefined
        user.emailVerificationTokenExpires = undefined
        await user.save()

        res.status(200).json({
            success:true,
            message:'Email verified successfully'
        })

    }catch(err){
        console.error('Error in verifyEmailController:', err);
        res.status(500).json({
            success:false,
            message:'Internal Server Error'
        })
    }
}


/**
 * @desc Login a user and return a JWT token
 * @route POST /api/auth/login
 * @access Public
 */
async function userLoginController(req,res){
    try{
        const {email,password} = req.body

        const user = await userModel.findOne({email}).select('+password')
        if(!user){
            return res.status(400).json({
                success:false,
                message:'Invalid email or password'
            })
        }

        if(!user.isVerified){
            return res.status(400).json({
                success:false,
                message:'Please verify your email before logging in'
            })
        }

        const isMatch = await user.comparePassword(password)
        if(!isMatch){
            return res.status(400).json({
                success:false,
                message:'Invalid email or password'
            })
        }

        const token = jwt.sign({id:user._id},process.env.JWT_SECRET_KEY,{expiresIn:'3d'})

        res.cookie('token', token)

        res.status(200).json({
            success:true,
            user : {
                username:user.username,
                email:user.email
            },
            message:'User logged in successfully',
            token
        })
    }catch(err){
        console.error('Error in userLoginController:', err);
        res.status(500).json({
            success:false,
            message:'Internal Server Error'
        })
    }
}


module.exports = {
    userRegisterController,
    userLoginController,
    verifyEmailController,
    userGoogleLoginController
}


