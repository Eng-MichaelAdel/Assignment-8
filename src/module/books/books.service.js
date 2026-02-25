import { getDB } from "../../DB/db.connection.js";

export const insertDocumentToBookCol = async (doc) => {
  const db = getDB();
  return await db.collection("books").insertOne({ ...doc });
};
export const insertManyDocumentToBookCol = async (docs) => {
  const db = getDB();
  return await db.collection("books").insertMany(docs);
};
