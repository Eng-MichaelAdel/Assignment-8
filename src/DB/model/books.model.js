import { getDB } from "../db.connection.js";

// export const booksModel = await db.createCollection("books", { validator: { $and: [{ title: { $exist: true } }, { title: { $type: "string" } }, { title: { $ne: "" } }] } });

export const createBooksModel = async () => {
  const db = getDB();
  return await db.createCollection("books", { validator: { $and: [{ title: { $exists: true } }, { title: { $type: "string" } }, { title: { $ne: "" } }] } });
};

export const booksModel = () => {
  const db = getDB();
  return db.collection("books");
};


