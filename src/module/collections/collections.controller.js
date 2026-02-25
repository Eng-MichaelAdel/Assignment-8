import { Router } from "express";
import { createauthorsCollection, createBooksCollection } from "./collections.service.js";

const router = Router();

// ~ 1. Create an explicit collection named “books” with a validation rule to ensure that each document has a non-empty “title” field.
router.post("/books", async (req, res, next) => {
  await createBooksCollection();
  return res.status(201).json({ message: "OK : 1" });
});

// ~ 2. Create an implicit collection by inserting data directly into a new collection named “authors”.
router.post("/authors", async (req, res, next) => {
  const result = await createauthorsCollection(req.body);
  console.log(result);
  return res.status(201).json(result);
});

export default router;
