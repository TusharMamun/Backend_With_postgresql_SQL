import { Result } from "pg"
import { pool } from "../../db"
import type { Iuser } from "./user.interface"
import bcrypt from "bcryptjs";

const creatUserByDb=async(payload:Iuser)=>{
    const {name,email,password,age} = payload
    const hasPassword = await bcrypt.hash(password,10)
    console.log(hasPassword)
  const result = await pool.query(`
INSERT INTO users(name,email,password,age)
VALUES  ($1,$2,$3,$4) RETURNING *
  `,[name,email,hasPassword,age]);
  delete result.rows[0].password
  delete result.rows[0].updated_at
  delete result.rows[0].created_at
  delete result.rows[0].is_active


return result
}
const getAllUsrByDb =async()=>{
      const result =  await pool.query(`
        
  SELECT * FROM users`)
    delete result.rows[0].password
  return result
}
const getSingleUserByDb = async (id:string)=>{

    const result = await pool.query(`
      SELECT * FROM users WHERE id=$1
      `,[id])
        delete result.rows[0].password
      return result
}
const UpdateUserByDb =async(payload:Iuser,id:string)=>{
    const {name,age,is_active} =payload
  const result =await pool.query(
  `
  UPDATE users
SET
 name =COALESCE($1, name) ,
age= COALESCE($2, age),
is_active =COALESCE($3, is_active),
updated_at =NOW()
WHERE id=$4 RETURNING *;
  `,[name,age,is_active,id]
)
  delete result.rows[0].password
return result
}
// const DeletUserFromDb=async(id:string)=>{
//    const result = await pool.query(
//   `
//   DELETE FROM users
//   WHERE id = $1
//   `,
//   [id]
// );
//   return result
// }
const DeletUserFromDb=async(id:string)=>{
    const result = await pool.query(
  `
  DELETE FROM users
  WHERE id = $1
  `,
  [id]
);
return result
}


export const userService = {creatUserByDb,getAllUsrByDb,getSingleUserByDb ,UpdateUserByDb,DeletUserFromDb}