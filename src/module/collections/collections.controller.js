import { Router } from "express";
import { createBooksCollection } from "./collections.service.js";

const router = Router();

// ~ 1. Create an explicit collection named “books” with a validation rule to ensure that each document has a non-empty “title” field.
router.post("/books", async (req, res, next) => {
  const result = await createBooksCollection();
  return res.status(201).json({ message: "OK : 1" });
});

export default router;
