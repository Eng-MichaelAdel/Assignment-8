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
