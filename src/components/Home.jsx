import React, { useState } from 'react';

export default function Home() {
  let storeBooks = JSON.parse(localStorage.getItem("book-data")) || [];

  let favBook = JSON.parse(localStorage.getItem("fav-books")) || [];

  const [book, setBook] = useState(storeBooks);

   // Remove Books
   const removeHandler = (bookName) => {
    const bookLeft = book.filter((b) => b.name !== bookName);
    setBook(bookLeft);
    localStorage.setItem("book-data", JSON.stringify(bookLeft));
  };

  // Add Fav Books
  const favHandler = (book) => {
    const isAlreadyFav = favBook.find((b) => b.name === book.name);
    if (isAlreadyFav) {
      toast.warning("Already in Fav");
      return
    } 
      const updatedFavBook = [...favBook, book];
      localStorage.setItem("fav-books", JSON.stringify(updatedFavBook));
      toast.success("Book Added To Fav");
    
  };

  return (
    <div className="p-6">
      <h2 className=" font-bold text-center mb-8">📚 Book Library</h2>
      <div className="container d-flex flex-nowrap gap-3">
        {book.map((bookData, index) => (
          <div
            key={index}
            className="card  p-4 w-25 h-50 shadow-lg  "
          >
            <img
              src={bookData.image}
              alt={bookData.name}
              className=""
            />
            <h2 className="text-xl font-semibold">{bookData.bookName}</h2>
            <p className="text-sm text-gray-600 font-medium">{bookData.bookAuther}</p>
            <p className="text-gray-700 text-sm mt-2">{bookData.description}</p>
              
            <div class="btn-group" role="group" aria-label="Basic example">
          <button type="button" class="btn btn-primary">Update</button>
          <button onClick={() => removeHandler(bookData.name)} type="button" class="btn btn-primary">Remove</button>
          <button type="button" class="btn btn-primary"onClick={() => favHandler(bookData)}>Favrate</button>
        </div>
          </div>
        ))}
      </div>
    </div>
  );
}
