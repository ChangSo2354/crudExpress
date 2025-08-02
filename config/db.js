import mysql from 'mysql2'
import {config} from 'dotenv'

config();

const db = mysql.createConnection({
    host: process.env.DBHOST,
    user: process.env.DBUSER,
    password: process.env.DBPASS,
    database: process.env.DBNAME
})

db.connect((err)=>{
    if(err){
        console.log('Database is error',err.message);
    }//else{
    //     console.log('Database connect success');
    // }
})

export default db;