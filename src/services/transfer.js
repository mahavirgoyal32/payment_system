import { ulid } from "ulid";
import { sequelize } from "../config/database.js";
import { Account, Transaction } from "../db/models/index.js"




/*


params = {
sender_account_id,
receiver_account_id,
amount,
idempotency_key
}
*/
export const transferMoney = async (params) => { 
    // TODO lock account Ids to prevent concurrency issues

    const {transaction} = await sequelize.transaction(); // use transaction for consistency
    

    const senderAccount = await Account.findOne({ where: {account_id: params.sender_account_id} });

    if(!senderAccount) {
        throw new Error("Sender account not found");

    }


    const receiverAccount = await Account.findOne({ where: {account_id: params.receiver_account_id} });

    if(!receiverAccount) {
        throw new Error("Receiver account not found");

    }
// check balance
    if(senderAccount.balance < params.amount) {
        throw new Error("Insufficient balance in sender account");}


    const transactionData = await Transaction.findOne({
        where: { idempotency_key: params.idempotency_key }
    });

    if (transactionData) {
        throw new Error("Transaction already exists");
    }

  // ytransaction lock sender and receiver accounts to prevent
  await senderAccount.lock({ transaction });
    

    const transactionDataSender = {
        account_id: senderAccount.id,
        amount: params.amount,
        action: "SEND_MONEY",
        idempotency_key: params.idempotency_key
    }
    const newTransaction = await Transaction.create(transactionDataSender, transaction);

    const transactionDataReceiver = {
        account_id: receiverAccount.id,
        amount: params.amount,
        action: "RECEIVE_MONEY",
        idempotency_key: params.idempotency_key
    }
    await Transaction.create(transactionDataReceiver, transaction);

    // Update account balance
    const newBalanceSender = senderAccount.balance - params.amount;
    await Account.update({ balance: newBalanceSender }, { where: { id: senderAccount.id }, transaction });


    const newBalanceReceiver = receiverAccount.balance + params.amount;
    await Account.update({ balance: newBalanceReceiver }, { where: { id: receiverAccount.id }, transaction });

    // release locks and commit transaction
    await transaction.commit();

    return newTransaction;


}