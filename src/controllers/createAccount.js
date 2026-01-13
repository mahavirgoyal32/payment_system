import { createAccount } from "../services/index.js";


export const createAccountController = async (req, res) => {

    const accountData = req.body;

    try {
        const newAccount = await createAccount(accountData);
        res.status(200).json({ message: "Account created successfully", account: newAccount });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}