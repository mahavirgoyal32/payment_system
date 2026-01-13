import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
    class account extends Model {
        static associate(models) {
        }
    }
    account.init({
        id: {
            primaryKey: true
        },
        account_id: {
            type: DataTypes.Integer,
            allowNull: false,
        },
       action: { // contains "DEPOSIT_MONEY", "SEND_MONEY", "RECEIVE_MONEY"
            type: DataTypes.STRING,
       },
       idempotency_key: { // to ensure uniqueness of transaction
            type: DataTypes.STRING,
            unique: true,
       }


    }, {
        sequelize,
        tableName: 'transaction',
        modelName: 'Transaction',
        timestamps: true
    });
    return account;
}