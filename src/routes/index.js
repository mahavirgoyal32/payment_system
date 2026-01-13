import express from "express";
import {
    createAccountController,
    depositMoneyController,
    transferMoneyController
} from "../controllers/index.js";

const router = express.Router();

router.post("/account/create", createAccountController);
router.post("/account/money/deposit", depositMoneyController);
router.post("/account/money/send", transferMoneyController);

export { router };
