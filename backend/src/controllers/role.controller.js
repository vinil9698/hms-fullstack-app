import models from "../models/index.js";

export default class RoleController {

    async getAll(req, res) {
        try {
            const roles = await models.Role.findAll();

            return res.status(200).json({ message: "Roles fetched successfully", data: roles });
        } catch (err) {
            return res.status(500).json({ message: `Server error: ${err}` });
        }
    }

    async create(req, res) {
        try {
            const existingRole = await models.Role.findOne({ where: { name: req.body.name } });
            if(existingRole) return res.status(500).json({ message: 'Name already exists' });

            const newRole = await models.Role.create(req.body);

            return res.status(201).json({ message: "Role created successfully", role: newRole })
        } catch (err) {
            return res.status(500).json({ message: `Server error: ${err}` });
        }
    }

    async update(req, res) {
        try {

            const existingRole = await models.Role.findOne({ where: { name: req.body.name } });
            if(existingRole && existingRole.id != req.body.id) return res.status(500).json({ message: 'Name already exists' });
            
            const [rowsAffected] = await models.Role.update(req.body, { where: { id: req.params.id } });

            if (rowsAffected == 0) return res.status(500).json({ message: 'Role not found' });

            return res.status(200).json({ message: "Role updated successfully" })
        } catch (err) {
            return res.status(500).json({ message: `Server error: ${err}` });
        }
    }

    async delete(req, res) {
        try {
            const rowsAffected = await models.Role.destroy({ where: { id: req.params.id } });

            if (rowsAffected == 0) return res.status(500).json({ message: 'Role not found' });

            return res.status(200).json({ message: "Role deleted successfully" })
        } catch (err) {
            return res.status(500).json({ message: `Server error: ${err}` });
        }
    }
}