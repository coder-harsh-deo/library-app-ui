import { useEffect, useState } from "react";
import { getBooks } from "../services/bookService";

export default function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const data = await getBooks();
      console.log(data); // ✅ check this in console
      setBooks(Array.isArray(data) ? data : [data]); 
      // 👆 handles both single object & array response
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div>
      <h2>Books</h2>
      {books.map((book, index) => (
        <div key={index}>
          <p>{book.title}</p>
        </div>
      ))}
    </div>
  );
}