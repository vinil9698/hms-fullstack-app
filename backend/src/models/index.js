import { sequelize } from "../config/database.js";

// Import models
import User from "./user.model.js";
import Role from "./role.model.js";

// Put models in object
export const models = {
    User,
    Role,
};

// Initialize all models
Object.values(models).forEach((model) => {
    if (model.initModel) {
        model.initModel(sequelize);
    }
});

// Setup associations
Object.values(models).forEach((model) => {
    if (model.associate) {
        model.associate(models);
    }
});

export default models;
