import { booksModel, createBooksModel } from "../../DB/model/index.js";

export const createBooksCollection = async () => {
  return await createBooksModel();
};

export const getbooks = async () => {
  const bookModel = booksModel();
  return
};
