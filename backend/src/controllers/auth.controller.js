import bcrypt from "bcrypt";
import models from "../models/index.js"; // Sequelize models
import { generateToken } from "../utils/jwt.js";

export default class AuthController {

    async register(req, res) {
        try {
            const { name, email, password, role_id } = req.body;

            const existingUser = await models.User.findOne({ where: { email } });
            if (existingUser) {
                return res.status(409).json({ message: "Email already registered" });
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(password, 10);

            await models.User.create({
                name,
                email,
                password: hashedPassword,
                role_id
            });

            return res.status(201).json({ message: "User registered successfully" });
        } catch (err) {
            return res.status(500).json({ message: `Server error: ${err}` });
        }
    }

    async login(req, res) {
        try {
            const { email, password } = req.body;

            const user = await models.User.findOne({
                where: { email },
                include: models.Role
            })

            if(!user) return res.status(404).json({ message: "User Not Found" });

            const passwordMatch = await bcrypt.compare(password, user.password);

            if(!passwordMatch) return res.status(500).json({ message: "Password not matched" });

            const token = generateToken({
                id: user.id,
                email: user.email,
                role: user.name
            })

            return res.status(200).json({ message: "Login Sucess", token: token })
        } catch (err){
            return res.status(500).json({ message: `Server error: ${err}` });
        }
    }
}
