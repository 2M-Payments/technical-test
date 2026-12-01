import express from "express";
import { logger } from "@rsbuild/core";

const app = express();

app.get("/", (req, res) => {
  const id = req.query.id;
  logger.info(`received request with id: ${id}`);

  res.send("Hello, World!");
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
  logger.info(`server is running on port ${PORT}`);
});
