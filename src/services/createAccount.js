import { ulid } from "ulid";
import { Account } from "../db/models/index.js"


export const createAccount = async (accountData) => {
try {
    

    const account = await Account.findOne({ where: {cell_phone: accountData.cell_phone} }); // cell_phone

    if(account) {
        throw new Error("Account with this cell phone already exists");

    }
    const newAccount = await Account.create({
        account_id: new ulid(), // accountId of user
        cell_phone: accountData.cell_phone,
        name: accountData.name,
        address: accountData.address,
        pin_code: accountData.pin_code,
    });
    return newAccount;
} catch (error) {
    console.log("error--------in caccount", error);
    
    throw error;
    
}


}