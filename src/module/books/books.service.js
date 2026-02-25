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
  return await db.collection("books").updateOne({ title }, { $set: { ...updatedInfo } });
};
