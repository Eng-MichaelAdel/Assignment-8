import { Router } from "express";
import { insertDocumentToBookCol, insertManyDocumentToBookCol } from "./books.service.js";

const router = Router();

// ~ 5. Insert one document into the books collection.
router.post("/", async (req, res, next) => {
  const result = await insertDocumentToBookCol(req.body);
  return res.status(201).json(result);
});

// ~ 6. Insert multiple documents into the books collection with at least three records.
router.post("/batch", async (req, res, next) => {
  const result = await insertManyDocumentToBookCol(req.body);
  return res.status(201).json(result);
});

export default router;
