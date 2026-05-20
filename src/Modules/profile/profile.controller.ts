import type { Request, Response } from "express"
import { profileService } from "./profle.service"
import { pool } from "../../db"
import { userService } from "../user/user.service";

const creatProfile=async(req:Request,res:Response)=>{
try {
    const result = await profileService.creatProfileIntoDb(req.body);
res.status(201).json                        ({
    success:true,message:"profile created success fully",data:result.rows[0]
})
} catch (error:any) {
     res.status(401).json({
     success:false,message:error.message
    })
  }
}
const getAllprofile = async(req:Request,res:Response)=>{
  try {
const result =await profileService.getAllProfile()
  res.status(200).json({
    success:true,message:"Data retrive success fully",
deta:result.rows
  })
  } catch (error:any) {
    res.status(401).json({
     success:false,message:error
    })
  }
}


export const profileController ={creatProfile,getAllprofile}