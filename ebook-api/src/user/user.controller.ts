import UserModel from  './user.model'
import { Request,Response } from "express";
import Exc from '../util/exc.util';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { UserInterface } from './user.interface';
import { AuthInterface } from '../middleware/gaurd.middleware';
import sendEmail from '../util/sendEmail';
import { forgotPasswordTemplate } from '../util/template';

const FOURTEEN_MINUTE = 840000
const SIX_DAYS = 518400000

const getToken = (user: UserInterface) =>{
   console.log("userimage",user.image)
   const payload = {
      id:user._id,
      fullname: user.fullname,
      email: user.email,
      mobile:user.mobile,
      role:user.role,
      image: user.image ? user.image : null
   }
    const accessToken = jwt.sign(payload, process.env.AUTH_SECRET as string, {expiresIn:'15m'})
    const refreshToken = jwt.sign(payload, process.env.RT_SECRET as string, {expiresIn:'7d'})

    return {
      accessToken,
      refreshToken
    }
}

export const fetchUser = (req: Request,res: Response) => {
	res.send("hello");
}

export const createUser = Exc( async (req: Request, res: Response)=>{
   const user = new UserModel(req.body);
   await user.save();
   res.json({message:'signup sucess'})
})

export const login = Exc(async (req: Request , res: Response) =>{
const {email,password} = req.body
const user: UserInterface | null = await UserModel.findOne({email})

if(!user)
   return res.status(404).json({message: 'User does not exists'})

const isLogged = await bcrypt.compare(password, user.password)

if(!isLogged)
	return res.status(401).json({message:'incorrect password'})

const {accessToken,refreshToken} = getToken(user);
res.cookie('accessToken',accessToken,{
   maxAge: FOURTEEN_MINUTE,
   domain: process.env.NODE_ENV === "dev" ? "localhost" : process.env.DOMAIN,
   secure: process.env.NODE_ENV === "dev" ? false : true,
   httpOnly: true
})

res.cookie('refreshToken',refreshToken,{
   maxAge: SIX_DAYS,
   domain: process.env.NODE_ENV === "dev" ? "localhost" : process.env.DOMAIN,
   secure: process.env.NODE_ENV === "dev" ? false : true,
   httpOnly: true
})

res.json({message:'login success!',role:user.role})

})

export const session = Exc(async(req:Request , res:Response)=>{
   const {accessToken} = req.cookies

   if(!accessToken)
      return res.status(401).send("Unauthorized");

   const user = await jwt.verify(accessToken,process.env.AUTH_SECRET as string)
   res.json(user)

}) 

export const logout = Exc(async(req:Request,res:Response)=>{
   res.cookie('accessToken',null,{
      maxAge: 0,
      domain: process.env.NODE_ENV === "dev" ? "localhost" : process.env.DOMAIN,
      secure: process.env.NODE_ENV === "dev" ? false : true,
      httpOnly: true
   })

   res.cookie('refreshToken',null,{
      maxAge: 0,
      domain: process.env.NODE_ENV === "dev" ? "localhost" : process.env.DOMAIN,
      secure: process.env.NODE_ENV === "dev" ? false : true,
      httpOnly: true
   })

   res.json({message:"Logout success"})
})

export const refreshToken = Exc(async(req:AuthInterface,res:Response)=>{
   const user: UserInterface | null = await UserModel.findById(req.user.id);

   if(!user)
   {
         res.cookie('accessToken',null,{
         maxAge: 0,
         domain: process.env.NODE_ENV === "dev" ? "localhost" : process.env.DOMAIN,
         secure: process.env.NODE_ENV === "dev" ? false : true,
         httpOnly: true
      })

      res.cookie('refreshToken',null,{
         maxAge: 0,
         domain: process.env.NODE_ENV === "dev" ? "localhost" : process.env.DOMAIN,
         secure: process.env.NODE_ENV === "dev" ? false : true,
         httpOnly: true
      })

      return res.status(401).json({message:"user doesn't exists"})
   }

   const {accessToken,refreshToken} = getToken(user);
   res.cookie('accessToken',accessToken,{
      maxAge: FOURTEEN_MINUTE,
      domain: process.env.NODE_ENV === "dev" ? "localhost" : process.env.DOMAIN,
      secure: process.env.NODE_ENV === "dev" ? false : true,
      httpOnly: true
   })

   res.cookie('refreshToken',refreshToken,{
      maxAge: SIX_DAYS,
      domain: process.env.NODE_ENV === "dev" ? "localhost" : process.env.DOMAIN,
      secure: process.env.NODE_ENV === "dev" ? false : true,
      httpOnly: true
   })
   
   res.json({message:'refresh token success!',role:user.role})
})

export const updateImage = Exc(async(req:AuthInterface,res:Response)=>{
    await UserModel.findByIdAndUpdate(req.user.id, {image:req.body.image},{new:true})
    res.json({message:"image updated"})
})

export const forgotPassword = Exc(async (req:Request,res:Response)=>{
   const user = await UserModel.findOne({email:req.body.email})
     
   if(!user)
      return res.status(404).json({message:"User does not exists"});

   const token = await jwt.sign({id:user._id}, process.env.FORGOT_PASSWORD_TOKEN as string, {expiresIn:"15m"})

   const link = `${process.env.DOMAIN}/forgot-password?token=${token}`

   const sent = await sendEmail(user.email,"forgot password",forgotPasswordTemplate(user.fullname,link))

   if(!sent)
      return res.status(424).json({message:"email not sent"})

   return res.status(200).json({message:"email sent to your mail succesfully"})
})

export const forgotSession = Exc(async (req:Request,res:Response)=>{
   return res.status(200).json({message:"verification succesfull"})
})

export const changePassword = Exc(async (req:AuthInterface,res:Response)=>{
   const {password} = req.body
   console.log(password)
   const encrypted = await bcrypt.hash(password.toString(),12)
   const user = await UserModel.findByIdAndUpdate(req.user.id, {password:encrypted})

   if(!user)
      return res.status(424).json({message:"Failed to update password"})

   res.status(200).json({message:"Password changed"})
})