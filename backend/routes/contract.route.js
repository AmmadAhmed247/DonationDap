import express, { Router } from "express"
import {getDonations,donate} from "../controllers/donation.controller.js"

const router=express.Router()
router.get("/getdonations",getDonations)
router.post("/donate",donate)
export default router