import { config } from "dotenv";
import { resolve } from "node:path";

const NODE_ENV = process.env.NODE_ENV;
config({ path: resolve(`./config/.env.${NODE_ENV}`) });

export const DB_NAME = process.env.DB_NAME ?? "";
