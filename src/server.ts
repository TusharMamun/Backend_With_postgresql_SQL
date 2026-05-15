import express, { type Application, type Request, type Response } from 'express'
import {Pool, Result} from 'pg'
import cors from 'cors'
import { error } from 'node:console'
import config from './config'
const app:Application = express()
const port = config.Port
app.use(express.json())
app.use(express.raw())
app.use(express.text())
app.use(express.urlencoded({extended:true}))
const pool = new Pool({
connectionString:config.connectionString
})
const initDB =async()=>{
  try {
await pool.query(`
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50),
    email VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(20) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    age INT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
)
`);
// await pool.query(`CREATE TABLE IF NOT EXISTS users(
//   id SERIAL PRIMARY KEY ,
//   name VARCHAR(20)

//   )`)

  } catch (error) {
    console.log(error)
  }
}
initDB()

app.get('/', (req:Request, res:Response) => {
  res.status(200).json({message:"Express Server is running",Atuhor:"Md tushar "})
})
app.post('/api/user',async(req:Request,res:Response)=>{
// console.log(req.body)

const {name,email,password,age} = req.body

try {
  const result = await pool.query(`
INSERT INTO users(name,email,password,age)
VALUES  ($1,$2,$3,$4) RETURNING *
  `,[name,email,password,age])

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
})
// app.get('/api/user',async(req:Request,res:Response)=>{
// res.send("all data ")

// })
app.get('/api/user', async(req:Request,res:Response)=>{
  try {
  const result =  await pool.query(`
  SELECT * FROM users`)
  res.status(200).json({
    success:true,message:"Data retrive success fully",
deta:result.rows
  })
  } catch (error:any) {
    res.status(401).json({
     success:false,message:error
    })
  }
})
app.get('/api/user/:id',async(req:Request,res:Response)=>{
  const {id} =req.params
  try {
    const result = await pool.query(`
      SELECT * FROM users WHERE id=$1
      `,[id])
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


})

app.put('/api/user/:id',async(req:Request,res:Response)=>{
  const {id} =req.params;
  const {name,age,is_active,updated_at} = req.body
try {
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
// const result = await pool.query(`
//   UPDATE users
//   SET name=($1),
//   SET age=($2),
//   SET is_active=($3),
//   SET updated_at=NOW(),
// // WHERE id=$4 RETURNING *;

//   `,[name,age,is_active,id])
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
})

app.delete('/api/user/:id' ,async(req:Request,res:Response)=>{
  const {id} = req.params
try {
  const result = await pool.query(
  `
  DELETE FROM users
  WHERE id = $1
  `,
  [id]
);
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
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
