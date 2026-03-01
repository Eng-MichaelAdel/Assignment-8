import { getDB } from "../../DB/db.connection.js";

export const insertDocumentToBookCol = async (doc) => {
  const db = getDB();
  return await db.collection("books").insertOne({ ...doc });
};

export const insertManyDocumentToBookCol = async (docs) => {
  const db = getDB();
  return await db.collection("books").insertMany(docs);
};

export const updateBookByTitle = async (title, updatedInfo) => {
  const db = getDB();
  const updated = await db.collection("books").updateOne({ title }, { $set: { ...updatedInfo } });
  if (!updated.matchedCount) {
    throw new Error("there is no book of these title", { cause: { status: 404 } });
  }
  return updated;
};

export const getBookByTitle = async (title) => {
  const db = getDB();
  const book = await db.collection("books").findOne({ title });
  if (!book) {
    throw new Error("no book found , please enter a valid book title", { cause: { status: 404 } });
  }
  return book;
};

export const getBooksBetweenYears = async (fromYear, toYear) => {
  const db = getDB();
  if (isNaN(fromYear) || isNaN(toYear)) {
    throw new Error("Invalid year format", { cause: { status: 400 } });
  }
  const books = await db
    .collection("books")
    .find({ year: { $gte: fromYear, $lte: toYear } })
    .toArray();
  if (!books.length) {
    throw new Error("no books founded between these period", { cause: { status: 404 } });
  }

  return books;
};

export const getBooksByGener = async (genre) => {
  const db = getDB();
  const books = await db
    .collection("books")
    .find({ genres: { $regex: genre, $options: "i" } })
    .toArray();
  if (!books.length) {
    throw new Error("no books founded Iclude these gener", { cause: { status: 404 } });
  }
  return books;
};

export const getBooksInPagination = async () => {
  const db = getDB();
  const books = await db.collection("books").find().skip(2).limit(3).sort({ year: -1 }).toArray();
  if (!books.length) {
    throw new Error("no books founded", { cause: { status: 404 } });
  }

  return books;
};

export const getBooksOfIntType = async () => {
  const db = getDB();
  const books = await db
    .collection("books")
    .find({ year: { $type: "int" } })
    .toArray();
  if (!books.length) {
    throw new Error("no books founded", { cause: { status: 404 } });
  }

  return books;
};

export const getBooksExcludeGenres = async (ExcludeGenres) => {
  const db = getDB();

  //   finding books using case-insensitive regex to exclude documents that match certain patterns, ignoring uppercase/lowercase
  const books = await db
    .collection("books")
    .find({ genres: { $nin: ExcludeGenres.genre.map((g) => new RegExp(`^${g}$`, "i")) } })
    .toArray();
  if (!books.length) {
    throw new Error("no books founded", { cause: { status: 404 } });
  }
  return books;
};

export const deleteBooksBeforeYear = async (year) => {
  const db = getDB();
  if (isNaN(year)) {
    throw new Error("Invalid year format", { cause: { status: 400 } });
  }
  const res = await db.collection("books").deleteMany({ year: { $lte: year } });
  if (!res.deletedCount) {
    throw new Error("no books founded below these year", { cause: { status: 404 } });
  }
  console.log(res);

  return res;
};

export const filterBooksByYear = async () => {
  const db = getDB();
  const res = await db
    .collection("books")
    .aggregate([{ $match: { year: { $gt: 2000 } } }, { $sort: { year: -1 } }])
    .toArray();
  if (res.length === 0) {
    throw new Error("no books founded", { cause: { status: 404 } });
  }
  console.log(res);

  return res;
};

export const filterBooksByYearWithProjection = async () => {
  const db = getDB();
  const res = await db
    .collection("books")
    .aggregate([{ $match: { year: { $gt: 2000 } } }, { $project: { year: 1, title: 1, author: 1, _id: 0 } }])
    .toArray();
  if (res.length === 0) {
    throw new Error("no books founded", { cause: { status: 404 } });
  }
  console.log(res);

  return res;
};

export const getBooksIncludeUnwind = async () => {
  const db = getDB();
  const res = await db
    .collection("books")
    .aggregate([{ $unwind: { path: "$genres", includeArrayIndex: "index", preserveNullAndEmptyArrays: true } }])
    .toArray();
  if (res.length === 0) {
    throw new Error("no books founded", { cause: { status: 404 } });
  }
  console.log(res);

  return res;
};

export const getBooksJoiningWithLogs = async () => {
  const db = getDB();
  const res = await db
    .collection("books")
    .aggregate([
      {
        $lookup: {
          from: "logs",
          localField: "_id",
          foreignField: "book_id",
          as: "logs",
        },
      },
    ])
    .toArray();
  if (res.length === 0) {
    throw new Error("no books founded", { cause: { status: 404 } });
  }
  console.log(res);

  return res;
};
