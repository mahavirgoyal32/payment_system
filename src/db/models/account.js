import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
    class account extends Model {
        static associate(models) {
        }
    }
    account.init({
        id: {
            type: DataTypes.Integer,
            primaryKey: true,
            autoIncrement: true
        },
        account_id: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        cell_phone: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        address: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        pin_code: {
            type: DataTypes.STRING,
            allowNull: false,   
        },
        balance: {
            type: DataTypes.Integer,
            allowNull: false,
            defaultValue: 0
        }
    }, {
        sequelize,
        tableName: 'account',
        modelName: 'Account',
        timestamps: true
    });
    return account;
}