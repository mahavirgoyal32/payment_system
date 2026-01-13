import { ulid } from "ulid";
import { Account, Transaction } from "../db/models/index.js"
import {sequelize} from "../config/database.js";


export const depositMoney = async (params) => {

    const {transaction} = await sequelize.transaction(); // use transaction for consistency

    const account = await Account.findOne({ where: {account_id: params.account_id} });

    if(!account) {
        throw new Error("Account not found");

    }

    const transactionData = await Transaction.findOne({
        where: { idempotency_key: params.idempotency_key }
    });

    if (transactionData) {
        throw new Error("Transaction already exists");
    }

    const transactionDataCreate = {
        account_id: account.id,
        amount: params.amount,
        action: "DEPOSIT_MONEY",
        idempotency_key: params.idempotency_key
    }
    const newTransaction = await Transaction.create(transactionDataCreate, {transaction});
    
    // Update account balance
    const newBalance = account.balance + params.amount;
    await Account.update({ balance: newBalance }, { where: { id: account.id }, transaction });

    await transaction.commit();

    return newTransaction;


}