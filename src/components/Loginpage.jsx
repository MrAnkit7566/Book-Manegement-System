import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Loginpage() {
  const [errors,setErrors]=useState({})
  const [formdata, setFormData] = useState({ username: "", password: "" });

  //Form Validation 

  const formValidator = ()=>{
    let newErrors={}
    let {username , password} = formdata;

    //Username validate
    if(username.trim().length<4){
      newErrors.username="Username sahi se dalo.."
    }else if(!/^[a-zA-Z\s0-9]+$/.test(username)){
      newErrors.username="Username sahi se dalo.."
    }
    //password validate
    if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,20}$/.test(password)){
      newErrors.password="Password must be at least 6 characters and include at least one number one chapital character one spacial symbol.";
    }
    return newErrors;
  }



  const changeHandler =(e)=>{
    let {name,value} = e.target;
    console.log(value);

    setFormData((prev)=> ({
      ...prev,[name]:value,
    })) 

    setErrors((error)=>({
      ...error,[name]:"",
    }))
    
  }
  

  const submitHandler = (e) => {
    e.preventDefault();
    const errorValidate = formValidator();
    setErrors(errorValidate);
  
    if (Object.keys(errorValidate).length > 0) {
      toast.error("Fill all fields correctly...");
      return;
    }
  
    toast.success("Welcome to the website!");
    let existingUser = JSON.parse(localStorage.getItem("user-data")) || [];
    const updatedUsers = [...existingUser, formdata];
    localStorage.setItem("user-data", JSON.stringify(updatedUsers));
  
    setFormData({
      username: "",
      password: "",
    });
  };
  

  return (
    <form className="container p-5 d-flex align-items-center justify-content-center" onSubmit={submitHandler}>
      <ToastContainer />
      <div className='card border border-3 w-50 p-4 align-content-center justify-content-center shadow-lg mb-5 bg-white rounded'>
        <h3 className="text-center">Login Us</h3>
        <label htmlFor="username">Username</label>
        <input
          id="username"
          name="username"
          className="form-control form-control-lg "
          placeholder='Username'
          type="text"
          value={formdata.username}
          onChange={changeHandler}
        />{errors.username&&<span className='text-danger fw-bold'>{errors.username}</span>}<br />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          className="form-control form-control-lg"
          placeholder='Password'
          type="password"
          value={formdata.password}
          onChange={changeHandler}
        />{errors.password&&<p className='text-danger fw-bold'>{errors.password}</p>}<br />
        <button type='submit' className='btn btn-primary'>Login</button><br /><br />
        <p className="text-center">Don't have any account?</p>
        <div className="text-center">
          <Link to="/signup">Sign Up</Link>
        </div>
      </div>
    </form>
  );
}
