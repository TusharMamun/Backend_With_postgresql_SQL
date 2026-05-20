import express, { type Application, type Request, type Response } from 'express'


import {  pool } from './db'
import { userRout } from './Modules/user/user.route'
import { profileRoute } from './Modules/profile/profile.route'
import { authRouter } from './Modules/auth/auth.route'
export const app:Application = express()

app.use(express.json())
app.use(express.raw())
app.use(express.text())
app.use(express.urlencoded({extended:true}))



app.get('/', (req:Request, res:Response) => {
  res.status(200).json({message:"Express Server is running",Atuhor:"Md tushar "})
})

app.use('/api/user',userRout);
app.use('/api/profiles',profileRoute)
app.use('/api/auth',authRouter)

// app.get('/api/user',async(req:Request,res:Response)=>{
// res.send("all data ")

// })






