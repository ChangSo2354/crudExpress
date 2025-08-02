import express from 'express'
import {config} from 'dotenv'
import cors from 'cors'
import studentRoute from './routes/studentRoute.js'

config();
const server = express();
server.use(express.json());
server.use(cors());

server.use('/api/student',studentRoute)

server.listen(process.env.PORT,()=>{
    console.log(`server is runing http://${process.env.HOSTNAME}:${process.env.PORT}`);
})