import { Router } from 'express'
import { cadastrarEntrega, listarEntregas } from './entregasController.js'

const router = Router()

router.post('/', cadastrarEntrega)
router.get('/', listarEntregas)

export default router;