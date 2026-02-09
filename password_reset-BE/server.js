import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import userRoute from './routes/userRoute.js'
import cors from 'cors'

dotenv.config()
const app=express()
const PORT=process.env.PORT ||8000


connectDB()


// middleware
app.use(express.json())

// CORS configuration for deployment
const corsOptions = {
    origin: process.env.FRONTEND_URL || '*', // Use environment variable or allow all origins
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}
app.use(cors(corsOptions))
// front end api calling usage




// routes
app.use('/api',userRoute)



// endpoints using postman
app.get('/',(req,res)=>{
    res.send('api endpoint from server.js')
})

app.listen(PORT,()=>{
    console.log(`server is listening on ${PORT} `)
})


