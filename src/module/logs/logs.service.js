import { getDB } from "../../DB/db.connection.js";

export const insertOneDocIntoLogsColl = async (logDoc) => {
  const db = getDB();
  return await db.collection("logs").insertOne(logDoc);
};
