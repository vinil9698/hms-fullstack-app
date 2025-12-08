import express from 'express';
import RoleController from '../controllers/role.controller.js';

const router = express.Router();
const roleController = new RoleController();

router.get('/', (req, res) => roleController.getAll(req, res));
router.post('/', (req, res) => roleController.create(req, res));
router.put('/id/:id', (req, res) => roleController.update(req, res));
router.delete('/id/:id', (req, res) => roleController.delete(req, res));

export default router;