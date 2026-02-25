import express from "express";
import { NODE_ENV, PORT } from "../config/config.service.js";
import { authenticateDB } from "./DB/db.connection.js";
import { booksRouter, collectionsRouter, logsRouter } from "./module/index.js";
import { MongoServerError } from "mongodb";

const bootstrap = async () => {
  // Create app instance from express
  const app = express();

  // Database connection
  await authenticateDB();

  // parse the req body
  app.use(express.json());

  // Created Routers
  app.use("/collection", collectionsRouter);
  app.use("/books", booksRouter);
  app.use("/logs", logsRouter);

  // handle invalid routing
  app.use("{/*dummy}", (req, res, next) => {
    return res.status(404).json({ message: "Invalid application routing" });
  });

  // error handling
  app.use((error, req, res, next) => {
    let status;
    let message;

    if (error instanceof MongoServerError) {
      status = 400;
      message = `${error.name}:${error.message}`;
    } else {
      status = error.cause?.status ?? 500;
      message = status === 500 ? "something went wrong" : (error.message ?? "something went wrong");
      console.log({ errooooooor: error });
    }

    return res.status(status).json({ message, stack: NODE_ENV === "development" ? error.stack : undefined, error });
  });

  // server config
  const port = PORT;
  app.listen(port, () => {
    console.log(`server is running on port ::: ${port} 🚀`);
  });
};

export default bootstrap;
