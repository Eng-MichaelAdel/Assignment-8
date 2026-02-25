import { MongoClient } from "mongodb";
import { DB_NAME, DB_URL } from "../../config/config.service.js";

const client = new MongoClient(DB_URL, { serverSelectionTimeoutMS: 5000 });

/** @type {import("mongodb").Db} */
export let db;
export const authenticateDB = async () => {
  try {
    const connect = await client.connect();
    db = client.db(DB_NAME);
    console.log("Connection to database has been established successfully ❤️");
  } catch (error) {
    console.error("Unable to connect to the database 😢");
  }
};

export const getDB = () => {
  if (!db) {
    throw new Error("Database not connected yet!");
  }
  return db;
};
