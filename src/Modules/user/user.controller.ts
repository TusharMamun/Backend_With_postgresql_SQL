import type { Request, Response } from "express"
import { pool } from "../../db"
import { userService } from "./user.service"

const creatUser =async(req:Request,res:Response)=>{


// const {name,email,password,age} = req.body

try {
    const result = await userService.creatUserByDb(req.body)


  console.log(result.rows[0])


res.status(201).json({
message:"data created succes fullty",
data:result.rows[0]
})
} catch (error:any) {
  res.status(401).json({
message:error.message,

})
}
}
const getAllUser = async(req:Request,res:Response)=>{
  try {
const result =await userService.getAllUsrByDb()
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

const getSingleUser = async(req:Request,res:Response)=>{
  const {id} =req.params
  try {
const result =await userService.getSingleUserByDb(id as string)
      if(result.rows.length ===0){
        res.status(404).json({
        success:false,
        message:"User  not found",
      data:{}
        })
      }
 res.status(200).json({
  sucess:true,message:"Single User is retrive Successfull",data:result.rows[0]
 })
  } catch (error:any) {
     res.status(401).json({
     success:false,message:error
    })
  }
}

const UPdateUser = async(req:Request,res:Response)=>{
  const {id} =req.params;
//   const {name,age,is_active,updated_at} = req.body
try {
const result = await userService.UpdateUserByDb(req.body,id as string)

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
        data: {}
      });
    }

 res.status(200).json({
  sucess:true,message:" User Update  Successfull",
  data:result.rows[0]
 })


} catch (error:any) {
     res.status(401).json({
     success:false,message:error
    })
  }
}

// const DeletUser =async(req:Request,res:Response)=>{
//   const {id} = req.params
// try {
// const result = await userService.DeletUserFromDb(id as string)
//     if (result.rowCount === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//         data: {}
//       });
//     }

//  res.status(200).json({
//   sucess:true,message:" User delete  Successfull",

//  })

// } catch (error:any) {
//      res.status(500).json({
//      success:false,message:error
//     })
//   }
// }
const DeletUserData =async(req:Request,res:Response)=>{
  const {id} = req.params
try {
const result =await userService.DeletUserFromDb(id as string)
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
        data: {}
      });
    }

 res.status(200).json({
  sucess:true,message:" User delete  Successfull",

 })

} catch (error:any) {
     res.status(500).json({
     success:false,message:error
    })
  }
}


export const createdUserByController = {creatUser,getAllUser ,getSingleUser,UPdateUser,DeletUserData}