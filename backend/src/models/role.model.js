import { Model, DataTypes } from "sequelize";

export default class Role extends Model {
    
    static initModel(sequelize) {
        Role.init(
            {
                id: {
                    type: DataTypes.INTEGER,
                    primaryKey: true,
                    autoIncrement: true
                },
                name: {
                    type: DataTypes.STRING,
                    allowNull: false,
                    unique: true
                }
            },
            {
                sequelize,
                modelName: "Role",
                tableName: "roles",
            }
        );
    }

    static associate(models) {
        Role.hasMany(models.User, { foreignKey: "role_id" });
    }
}
