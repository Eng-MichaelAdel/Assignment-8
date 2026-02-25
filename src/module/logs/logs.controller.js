import { Router } from "express";
import { insertOneDocIntoLogsColl } from "./logs.service.js";

const router = Router()

router.post("/",async(req,res,next)=>{
    const result = await insertOneDocIntoLogsColl(req.body)
    return res.status(201).json(result)
})
export default router;