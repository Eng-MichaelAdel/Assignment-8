import { ObjectId } from "bson";
import { getDB } from "../../DB/db.connection.js";

export const insertOneDocIntoLogsColl = async (logDoc) => {
  const db = getDB();
  const log = {
    book_id: new ObjectId(logDoc.book_id),
    action: logDoc.action,
  };
  return await db.collection("logs").insertOne(log);
};
