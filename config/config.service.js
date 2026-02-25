import { config } from "dotenv";
import { resolve } from "node:path";

export const NODE_ENV = process.env.NODE_ENV;
config({ path: resolve(`./config/.env.${NODE_ENV}`) });

export const PORT = process.env.PORT ?? 3000

export const DB_URL = process.env.DB_URI ?? "mongodb+srv://Maico89:si7o123456789@cluster0.hosd7nf.mongodb.net/"
export const DB_NAME = process.env.DB_NAME ?? "Assignment8_mongoApp_js";
