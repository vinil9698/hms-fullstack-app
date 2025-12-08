import models from "../models/index.js";

export default class UserController {

    async getAll(req, res) {
        try {
            const users = await models.User.findAll();

            return res.status(200).json({ message: "Users fetched successfully", data: users });
        } catch (err) {
            return res.status(500).json({ message: `Server error: ${err}` });
        }
    }

    async update(req, res) {
        try {
            const existingUser = await models.User.findOne({ where: { email: req.body.email } });
            if(existingUser && existingUser.id != req.body.id) return res.status(500).json({ message: 'Email already registered' });
            
            const [rowsAffected] = await models.User.update(req.body, { where: { id: req.params.id } });

            if (rowsAffected == 0) return res.status(500).json({ message: 'User not found' });

            return res.status(200).json({ message: "User updated successfully" })
        } catch (err) {
            return res.status(500).json({ message: `Server error: ${err}` });
        }
    }

    async delete(req, res) {
        try {
            const rowsAffected = await models.User.destroy({ where: { id: req.params.id } });

            if (rowsAffected == 0) return res.status(500).json({ message: 'User not found' });

            return res.status(200).json({ message: "User deleted successfully" })
        } catch (err) {
            return res.status(500).json({ message: `Server error: ${err}` });
        }
    }
}