import express from 'express';
import UserController from '../controllers/user.controller.js';

const router = express.Router();
const userController = new UserController();

router.get('/', (req, res) => userController.getAll(req, res));
router.post('/', (req, res) => userController.create(req, res));
router.put('/id/:id', (req, res) => userController.update(req, res));
router.delete('/id/:id', (req, res) => userController.delete(req, res));

export default router;