import express from 'express'
import { console } from 'inspector'
import db from '../db.js'


const router = express.Router()

//All todos for LoggIn
router.post('/LoginTodo',(req,res)=>{

  //  const {userId} = req.body

    try {

        const prepareTodo = db.prepare(`SELECT * FROM todo WHERE user_id=? `)
        const todo = prepareTodo.all(req.userId)

        if(!todo) return res.status(400).send({message:'no todo found'})

            res.send({todo})

        
    } catch (error) {

        console.log('Error: ', error)
        
    }
    
})

//Create new todo
router.post('/createTodo',(req,res)=>{
      try {
        const task = "i am sujal singh mehra"
        const prepareTodo = db.prepare(`INSERT INTO todo (user_id,task,status) VALUES (?,?,?)`)
        const Todo = db.run(req.userId,task,0)

        res.send({message:'task created successfully!'})
      } catch (error) {
        console.log('Error: ',error)
      }
})

export default router