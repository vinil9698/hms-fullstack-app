import express from 'express';
import AuthController from '../controllers/auth.controller.js';

const router = express.Router();
const authController = new AuthController();

// Each route calls a method from AuthController
router.post('/register', (req, res) => authController.register(req, res));
router.post('/login', (req, res) => authController.login(req, res));

router.get('/', (req, res) => res.send("Auth API Working"));

export default router;
