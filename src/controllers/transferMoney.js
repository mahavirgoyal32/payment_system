import { transferMoney } from "../services/index.js";


export const transferMoneyController = async (req, res) => {


    try {
        const response = await transferMoney(req.body);
        res.status(200).json({ message: "Money transferred successfully", data: response });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}