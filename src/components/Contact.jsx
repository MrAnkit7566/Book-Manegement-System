import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Contact() {
  const [contForm, setContForm] = useState({ email: '', message: '' });

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setContForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = (e) => {
    e.preventDefault();
    const { email, message } = contForm;
  
    if (!email || !message) {
      toast.error('Message not sent. Please fill all fields.');
      return;
    }
  
    const contexisted = JSON.parse(localStorage.getItem("cont-data")) || [];
    const newContact = { email, message, id: Date.now() };
  
    contexisted.push(newContact); 
    localStorage.setItem("cont-data", JSON.stringify(contexisted));
  
    toast.success('Message Sent!');
    setContForm({ email: '', message: '' });
  };
  

  return (
    <div className="d-flex justify-content-center m-5">
      <ToastContainer />
      <form
        className="container bg-white rounded-4 shadow-lg p-4"
        style={{ maxWidth: '900px' }}
        onSubmit={submitHandler}
      >
        <div className="row align-items-center">
          <div className="col-md-6 d-none d-md-block">
            <img
              src="https://st2.depositphotos.com/1000423/9532/i/450/depositphotos_95320080-stock-photo-gears-background-image.jpg"
              alt="Contact illustration"
              className="img-fluid"
            />
          </div>

          <div className="col-md-6">
            <h3 className="fw-bold mb-3 text-primary">Contact us</h3>
            <div className="mb-3">
              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="Email"
                name="email"
                value={contForm.email}
                onChange={changeHandler}
                required
              />
            </div>
            <div className="mb-3">
              <textarea
                className="form-control form-control-lg"
                rows="4"
                placeholder="Message..."
                name="message"
                value={contForm.message}
                onChange={changeHandler}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn w-100 btn-outline-primary">
              Submit
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
