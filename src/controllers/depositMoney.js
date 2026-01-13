import { depositMoney } from "../services/index.js";


export const depositMoneyController = async (req, res) => {


    try {
        const response = await depositMoney(req.body);
        res.status(200).json({ message: "Money deposited successfully", data: response });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}