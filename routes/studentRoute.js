import express from 'express'

import db from '../config/db.js'

const studentRoute = express.Router();

studentRoute.post('/',(req,res)=>{
    const {name,gender,email} = req.body;

    if(!name || !gender || !email){
        return console.error('Please field out all form');
    }

    db.query('INSERT INTO `users`(`name`, `gender`, `email`) VALUE (?,?,?) ',
        [name,gender,email],
        (error)=>{
            if(error){
                return res.status(500).json({
                    error: error.message
                })
            }
            res.status(200).json({
                message: "Created",
                data: {name,gender,email}
            })
        }
    )
})

// route for get data from database
studentRoute.get('/',(req,res)=>{
    // prepare query state after run from database
    db.query('SELECT * FROM `users`', (err,rs)=>{
        // check error if insert fial
        if(err){
            return res.status(500).json({
                error: err.message
            })
        }
        // if success return 200 and json data
        res.status(200).json({
            message: "Get All",
            data:rs
        })
    })
})

studentRoute.put('/:id',(req,res)=>{
    const id = req.params.id
    const {name,gender,email} = req.body;

    if(!name || !gender || !email){
        return console.error('Please field out all form');
    }

    db.query('UPDATE `users` SET `name` = ?, `gender` = ? , `email` = ? WHERE `id` = ?',
        [name,gender,email,id],
        (error)=>{
            if(error){
                return res.status(500).json({
                    error: error.message
                })
            }
            res.status(200).json({
                message: "Update",
                data: {name,gender,email}
            })
        })
    
})

studentRoute.delete('/:id',(req,res) => {
    const id = req.params.id

    db.query('DELETE FROM `users` WHERE `id` = ?',
        [id],
        (err)=>{
            if(err){
            return res.status(500).json({
                error: err.message
            })
        }

        res.status(200).json({
            message: "Delete success",
        })
    })
})

export default studentRoute;