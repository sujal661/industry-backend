import express from 'express'
import path, { dirname } from 'path'
import {fileURLToPath} from 'url'
import authroute from './routes/authroute.js'
import todoroute from './routes/todoroutes.js'
import dotenv from 'dotenv'
import authMiddle from './middlewares/authMiddleWare.js'

dotenv.config()

const app = express()

const PORT = process.env.PORT


const __filename = fileURLToPath(import.meta.url);
const __dirname =dirname(__filename);

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,'../public')))


app.get("/", (req, res) => {
//  res.send(path.join(__dirname,'public','index.js'))
});

app.use('/auth',authroute)
app.use('/todo',authMiddle,todoroute)

app.listen(PORT,()=>{
    console.log(PORT)
    console.log(`server is started at port ${PORT}`)
})

