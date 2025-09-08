import pkg from 'pg';
import dotenv from 'dotenv';
const environment = process.env.NODE_ENV || 'development'



dotenv.config()
const port = process.env.PORT
const { Pool } = pkg;

const openDb = () => {
    const pool = new Pool({
        //user: 'postgres',
        //host: 'localhost',
        //database: 'todo',
        //password: 'qwe123',
        //port: 5432,
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: environment === 'development' ? process.env.DB_NAME :
            process.env.TEST_DB_NAME,
        password: process.env.DB_PASSWORD,
        port: process.env.DB_PORT
        ///TESTI POISTA ALLAOLEVA

    })
    return pool;
}
const pool = openDb()

///testeri
//console.log('XXXXX Database pool created:', pool);
//// testeri loppu

export {pool};

