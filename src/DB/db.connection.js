import { MongoClient } from "mongodb";
import { DB_URL } from "../../config/config.service.js";

const client = new MongoClient(DB_URL);

export const authenticateDB = async () => {
  try {
    const connect = await client.connect();
    console.log("Connection to database has been established successfully ❤️");
  } catch (error) {
    console.error("Unable to connect to the database 😢");
  }
};
