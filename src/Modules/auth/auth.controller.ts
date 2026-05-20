import type { Request, Response } from "express"
import { AuthService } from "./auth.service"

const loginUser=async(req:Request ,res:Response)=>{
try {
    const result= await AuthService.loginUserIntoDb(req.body)



     res.status(200).json({
    success:true,message:"Data retrive success fully",
deta:result
  })
} catch (error:any) {
    res.status(401).json({
        success:false,
        message:error.message,
        error:error

    })
}
}
export const Authcontroller ={
    loginUser
}