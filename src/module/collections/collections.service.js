import { getDB } from "../../DB/db.connection.js";
import { createBooksModel } from "../../DB/model/index.js";


export const createBooksCollection = async () => {
  return await createBooksModel();
};
export const createauthorsCollection = async (autorData) => {
  const db = getDB()
  return await db.collection("authors").insertOne({...autorData});
};


