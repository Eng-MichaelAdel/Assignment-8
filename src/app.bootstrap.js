import express from "express";
import { PORT } from "../config/config.service.js";

const bootstrap = () => {
  // Create app instance from express
  const app = express();

  // parse the req body
  app.use(express.json());

  // server config
  const port = PORT;
  app.listen(port, (error) => {
    console.log(`server is running on port ::: ${port} 🚀`);
  });
};

export default bootstrap;
