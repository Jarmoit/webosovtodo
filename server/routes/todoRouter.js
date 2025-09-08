import { pool } from '../helper/db.js'
import { auth } from '../helper/auth.js'
import { Router } from 'express'

const router = Router();
const port = process.env.PORT


//console.log('XXX Database pool in todoRouter:', pool);

router.get('/', (req, res, next) => {
    pool.query('SELECT * FROM task', (err, result) => {
        if (err) {
            return next(err)
        }
        res.status(200).json(result.rows || [])
    })
})

router.post('/create', auth,(req, res,next) => {
    const {task} = req.body

    if(!task) {
        return res.status(400).json({error: "Task is required"})
    }

pool.query('INSERT INTO task (description) VALUES ($1) RETURNING *',[task.description],
    (err, result) => {
    if (err) {
        console.log("Pool Query Tässä ollaan")
        console.error("pool.query sanoo:" ,err.message)
        return next(err)
        
    }
    res.status(201).json({id: result.rows[0].id, description: task.description})
    })
})

router.delete('/delete/:id', (req, res, next) => {
    //const pool= openDb()
    const {id} = req.params

    console.log('Deleting task with id: ${id}')
    pool.query('delete from task WHERE id = $1',
        [id], (err, result) => {
            if (err) {
                console.error(err.message)
                return next(err)
            }
            if (result.rowCount === 0) {
                return res.status(404).json({error: "Task not found"})
            }
            return res.status(200).json({id:id})
        })
    })

//app.listen(port, () => {
//    console.log(`Server is running on http://localhost:${port}`);
//});

export default router;