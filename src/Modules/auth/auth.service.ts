import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'
import { pool } from "../../db"
import type { logingInfo } from "./auth.interface"
import config from "../../config";


const loginUserIntoDb=async(payload:logingInfo)=>{
    const {email,password} = payload
// cheack if the user Exist in db
//compair password 
///generate token
const IsHaveUser=await pool.query(`
SELECT * FROM users WHERE  email =$1


    `,[email]);
    if(IsHaveUser.rows.length ===0){
        new Error("Invalid credentials")
    }
  const userdata =IsHaveUser.rows[0]
//   console.log(userdata)
const metchPassword = await bcrypt.compare(password , userdata.password)
console.log(metchPassword)


if(!metchPassword){
    throw new  Error("Invalid credentials")
}
console.log(metchPassword)

// const metchPassword =await bcrypt.compare(password,user.password)
// console.log(metchPassword)
// if(!metchPassword){
//         throw new Error("Invalid Credential")
// }


// token genearate
const jwtPayload ={
    id:userdata.id,
    name:userdata.name,
    email:userdata.email,

}


const accessToken= jwt.sign(jwtPayload,config.secret as string,{expiresIn:"1d"})

return {accessToken}
}



export const AuthService={
    loginUserIntoDb
}