import { Result } from "pg"
import { pool } from "../../db"
import { error } from "node:console"

const creatProfileIntoDb=async(payload:any)=>{
    const {user_id,bio,address,phone,gender} = payload
        // first check if the user is exiset??
const users = await pool.query(`
    SELECT *FROM users WHERE id = $1
    `,[user_id])
  if(users.rows.length === 0){
    throw new Error ("User Not Exists")
  }
  const result  = await pool.query(
    `
    INSERT INTO profiles(user_id,bio,address,phone,gender)values($1,$2,$3,$4,$5) RETURNING *`,[user_id,bio,address,phone,gender]
  )
  return result
}

const getAllProfile =async()=>{
      const result =  await pool.query(`
  SELECT *FROM profiles `)
  return result
}



export const profileService ={creatProfileIntoDb ,getAllProfile}