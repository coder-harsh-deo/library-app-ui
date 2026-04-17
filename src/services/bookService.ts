import API from "../api/axios";

export const getBooks = async () => {
  const response = await API.get("/api/books");
  return response.data;
};