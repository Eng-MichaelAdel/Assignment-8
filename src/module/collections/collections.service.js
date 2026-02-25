import { getDB } from "../../DB/db.connection.js";
import { createBooksModel, createLogsCappedModel } from "../../DB/model/index.js";

export const createBooksCollection = async () => {
  return await createBooksModel();
};

export const createauthorsCollection = async (autorData) => {
  const db = getDB();
  return await db.collection("authors").insertOne({ ...autorData });
};

export const createLogsCollection = async () => {
  return await createLogsCappedModel();
};

export const createIndexToBooksCollection = async()=>{
  const db=getDB()
  return db.collection("books").createIndex({title:1})
}