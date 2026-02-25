import { Router } from "express";
import { createauthorsCollection, createBooksCollection, createIndexToBooksCollection, createLogsCollection } from "./collections.service.js";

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

// ~ 3. Create a capped collection named “logs” with a size limit of 1MB.
router.post("/logs/capped", async (req, res, next) => {
  await createLogsCollection();
  return res.status(201).json({ message: "OK : 1" });
});

// ~ 4. Create an index on the books collection for the title field.
router.post("/books/index", async (req, res, next) => {
  const result = await createIndexToBooksCollection();
  return res.status(201).json(result);
});

export default router;
