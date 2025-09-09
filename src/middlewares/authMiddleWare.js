import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

const authMiddle = (req,res,next)=>{
    const token = req.headers['authorisation']


    jwt.verify(token,process.env.SECETE_KEY,(err,decode)=>{
        if(err) return res.status(401).json({message:'invalid user'})
            req.userId = decode.id
            next()
    })
}

export default authMiddle