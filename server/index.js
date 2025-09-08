//console.log('XXX Starting server...')
import express from 'express';
import cors from 'cors';
import todoRouter from './routes/todoRouter.js'
import userRouter from './routes/userRouter.js'
//import { pool } from './helper/db.js';
//console.log('Database pool imported:', pool);

const port = process.env.PORT

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use('/', todoRouter)
app.use('/user', userRouter)

app.listen(port, () => {
    console.log(`Server is runnin on http://localhost:${port}`);
});

app.use((err, req, res, next) => {
    const statusCode = err.status || 500
    res.status(statusCode).json({
        error: {
            message: err.message,
            status: statusCode
        }
    })
})