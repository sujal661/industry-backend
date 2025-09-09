import express from "express";
import bcrypt, { hashSync } from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../db.js";
import dotenv from "dotenv";
import prisma from "../prismaModel.js";

// Load .env into process.env
dotenv.config();

const router = express.Router();

//for user registration
router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  //(OLD METHOD)
  //  await bcrypt.genSalt(10,(err,salt)=>{

  //     bcrypt.hash(password,salt,(err,hash)=>{

  //         const token = jwt.sign({name:name},'ssshhh');

  //         res.send('user created successfully');

  //     })

  // })

  //(NEW METHOD)

  try {
    const hashedPassword = bcrypt.hashSync(password, 10); //this one is new

    const user = prisma.User.create({
      data:{
        username:username,
        password:hashedPassword
      }
    })

    // sqlite queries
    // const userDb = db.prepare(`INSERT INTO users (username,password)
    //     VALUES (?,?)
    //     `);
    // const result = userDb.run(username, hashedPassword);

    // console.log(result.lastInsertRowid);

    // const todoDb = db.prepare(`INSERT INTO todo (user_id,task)
    //     VALUES (?,?)`);

    // todoDb.run(result.lastInsertRowid, `hello kesa hai bhai`);

    // console.log("env file", process.env.SECETE_KEY);

    const token = jwt.sign(
      { id: user.id },
      `${process.env.SECETE_KEY}`
    );

    res.json(token);

    // res.sendStatus(200)
  } catch (error) {
    console.log("error msg", error);
    res.sendStatus(503);
  }
});

// for user login
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const prepareUser = db.prepare(`SELECT * FROM users WHERE username=? `);
    const user = prepareUser.get(username);

    if(!user) return res.status(404).send({message:'user not found'})

    const samePassword = bcrypt.compareSync(password,user.password);

    if(!samePassword) return res.status(400).send({message:'passwod is incorrect'})

      const token = jwt.sign({id:user.id},process.env.SECETE_KEY)

      res.send({token})

    bcrypt.compare();
  } catch (error) {
    console.log(error);
  }
});

export default router;
