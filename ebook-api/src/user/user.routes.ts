import express from "express"
const UserRouter = express.Router()
import { changePassword, createUser, fetchUser, forgotPassword, forgotSession, login, logout, refreshToken, session, updateImage } from  './user.controller'
import { AdminUserGuard, ForgotPasswordGaurd, RefreshTokenGuard } from "../middleware/gaurd.middleware"

UserRouter.get('/',fetchUser)
UserRouter.post('/signup',createUser)
UserRouter.post('/login',login)
UserRouter.get('/session',session)
UserRouter.get('/logout',logout)
UserRouter.put('/update-image',AdminUserGuard,updateImage)
UserRouter.get('/refresh-token',RefreshTokenGuard,refreshToken)
UserRouter.post('/forgot-password',forgotPassword)
UserRouter.post('/forgot-session',ForgotPasswordGaurd,forgotSession)
UserRouter.post('/change-password',ForgotPasswordGaurd, changePassword)
export default UserRouter