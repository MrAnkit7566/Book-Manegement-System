import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Addbook() {
  const [book, setBook] = useState({
    bookName: "",
    bookAuther: "",
    description: "",
    image: "",
  });

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setBook((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const changeImageHandler = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBook((prev) => ({
          ...prev,
          image: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const submitHandler = (e) => {
    e.preventDefault();
    const { bookName, bookAuther, description, image } = book;
    
    if (!bookName || !bookAuther || !description || !image) {
      toast.error("Sab bhar ke submit hoga..");
      return;
    }
  
    const newBook = { ...book, id: Date.now() };
    const bookExisted = JSON.parse(localStorage.getItem("book-data")) || [];
    bookExisted.push(newBook);
    localStorage.setItem("book-data", JSON.stringify(bookExisted));
  
    toast.success("Book added successfully!");
  
    setBook({
      bookName: "",
      bookAuther: "",
      description: "",
      image: "",
    });
  };
  

  return (
    <form className="container p-5 d-flex align-items-center justify-content-center" onSubmit={submitHandler}>
      <ToastContainer />
      <div className='card border border-3 w-50 p-4 shadow-lg bg-white rounded'>
        <h3 className="text-center">Add Book</h3>

        <label htmlFor="bookName">Book Name</label>
        <input
          className='form-control form-control-lg'
          type="text"
          name="bookName"
          value={book.bookName}
          onChange={changeHandler}
        /><br />

        <label htmlFor="bookAuther">Author Name</label>
        <input
          className='form-control form-control-lg'
          type="text"
          name="bookAuther"
          value={book.bookAuther}
          onChange={changeHandler}
        /><br />

        <label htmlFor="description">Description</label>
        <input
          className='form-control form-control-lg'
          type="text"
          name="description"
          value={book.description}
          onChange={changeHandler}
        /><br />

        <label htmlFor="image">Choose Image</label>
        <input
          className="form-control form-control-lg"
          type="file"
          onChange={changeImageHandler}
        /><br />

        <button className='btn btn-secondary' type='submit'>Add Book</button><br /><br />
      </div>
    </form>
  );
}
