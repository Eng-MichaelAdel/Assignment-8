import { Router } from "express";
import {
    deleteBooksBeforeYear,
  getBookByTitle,
  getBooksBetweenYears,
  getBooksByGener,
  getBooksExcludeGenres,
  getBooksInPagination,
  getBooksOfIntType,
  insertDocumentToBookCol,
  insertManyDocumentToBookCol,
  updateBookByTitle,
} from "./books.service.js";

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
  return res.json({ acknowledged: result.acknowledged, modifiedCount: result.modifiedCount, matchedCount: result.matchedCount });
});

// ~ 9. Find a Book with title “Brave New World”.
router.get("/title", async (req, res, next) => {
  const book = await getBookByTitle(req.query.title);
  return res.json(book);
});

// ~ 10. Find all books published between 1990 and 2010.
router.get("/year", async (req, res, next) => {
  const books = await getBooksBetweenYears(Number(req.query.from), Number(req.query.to));
  return res.json(books);
});

// ~ 11. Find books where the genre includes "Science Fiction".
router.get("/genre", async (req, res, next) => {
  const books = await getBooksByGener(req.query.genre);
  return res.json(books);
});

// ~ 12. Skip the first two books, limit the results to the next three, sorted by year in descending order.
router.get("/skip-limit", async (req, res, next) => {
  const books = await getBooksInPagination();
  return res.json(books);
});

// ~ 13. Find books where the year field stored as an integer.
router.get("/year-integer", async (req, res, next) => {
  const books = await getBooksOfIntType();
  return res.json(books);
});

// ~ 14. Find all books where the genres field does not include any of the genres "Horror" or "Science Fiction".
router.get("/exclude-genres", async (req, res, next) => {
  const books = await getBooksExcludeGenres(req.query);
  return res.json(books);
});

// ~ 15. Delete all books published before 2000.
router.delete("/before-year", async (req, res, next) => {
  const result = await deleteBooksBeforeYear(Number(req.query.year));
  return res.json(result);
});

export default router;
