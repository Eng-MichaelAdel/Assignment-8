import { Router } from "express";
import { insertDocumentToBookCol, insertManyDocumentToBookCol, updateBookByTitle } from "./books.service.js";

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

// ~ 8. Update the book with title “Future” change the year to be 2022.
router.patch("/:title", async (req, res, next) => {
  const result = await updateBookByTitle(req.params.title, req.body);
  if (!result.matchedCount) {
    throw new Error("there is no book of these title", { cause: { status: 404 } });
  }
  return res.json(result);
});

export default router;
