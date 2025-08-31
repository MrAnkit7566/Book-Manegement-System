import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {ToastContainer,toast} from "react-toastify"



export default function SignUp() {

  const [errors,setErrors] = useState({})
  const [formdata,setFormData] = useState({
    Name:"",
    email:"",
    phone:"",
    password:""

  })

  // form validator function 

  const formValidator = ()=>{

    let newErrors = {};
    let{Name,email,phone,password} = formdata;

    //name validation 
    if (Name.trim().length < 3) {
      newErrors.Name = "Naam to sahi se likh le bhai..";
    } if (!/^[a-zA-Z\s]+$/.test(Name)) {
      newErrors.Name = "Naam me sirf alphabets hone chahiye..";
    }
    
    //Email Validation
    const isValidEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!isValidEmail.test(email)) {
        newErrors.email = "Email bhi nhi dala ja rha tumpe...";
    }


    //Password Validation
    let isValidPassword =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,20}$/;
    if (!isValidPassword.test(password)) {
        newErrors.password = "Dimaag ka use kar...";
    }


    //Phone Validation
    const isValidPhone =
        /^(?:(?:\+|0{0,2})91(\s*|[\-])?|[0]?)?([6789]\d{2}([ -]?)\d{3}([ -]?)\d{4})$/
        if(!isValidPhone.test(phone)){
            newErrors.phone = "Sharam kar le number bhi yaad nhi h..";
        }

return newErrors;

  }

  let changeHandler = (e)=>{
    {/*let destructing the name and value from the object e */}
    let {name,value} = e.target;
    console.log(name,value);
    setFormData((prevValue)=>({
      ...prevValue,
      [name]:value,
    }))

    setErrors((prevErrors)=>({
      ...prevErrors,
      [name]:"",

    }));
  }

  let submitHandler =(e)=>{
    e.preventDefault();

    const validateErrors = formValidator();
    setErrors(validateErrors);
    if(Object.keys(validateErrors).length===0){
      let existingUsers = JSON.parse(localStorage.getItem("user-Data")) || [];
      const updatedUsers = [...existingUsers,formdata]
      localStorage.setItem("user-Data",JSON.stringify(updatedUsers));
      toast.success("form submitted Successfully");
      setFormData({
        name:"",
        email:"",
        phone:"",
        password:"",
      });
    }
   
  }
  return (
    <form className="container p-5 d-flex align-items-center justify-content-center" onSubmit={submitHandler}>
      <ToastContainer/>
  <div className='card border border-3 w-50 p-4 align-content-center justify-content-center shadow-lg p-3 mb-5 bg-white rounded'>
    <h3 className="text-center">Sign Up</h3>

    <label className="form-label" htmlFor="name">Username</label>
    <input
      id="Name"
      name="Name"
      className="form-control form-control-lg"
      placeholder="UserName"
      type="text"
      value={formdata.Name}
      onChange={changeHandler}/>
      {errors.Name&&<span className='text-danger fw-bold'>{errors.Name}</span>}{/*/shows the error for the firstName*/}<br />

    <label className="form-label" htmlFor="email">Email</label>
    <input
      id="email"
      name="email"
      className="form-control form-control-lg"
      placeholder="Email"
      type="email"
      value={formdata.email}
      onChange={changeHandler}
    /> {errors.email&&<span className='text-danger fw-bold'>{errors.email}</span>}{/*/shows the error for the firstName*/}
    <br />

    <label className="form-label" htmlFor="number">Phone</label>
    <input
      id="number"
      name="phone"
      className="form-control form-control-lg"
      placeholder="Phone"
      type="text"
      value={formdata.phone}
      onChange={changeHandler}
    />{errors.phone&&<span className='text-danger fw-bold'>{errors.phone}</span>}{/*/shows the error for the firstName*/}<br />

    <label className="form-label" htmlFor="password">Password</label>
    <input
      id="password"
      name="password"
      className="form-control form-control-lg"
      placeholder="Password"
      type="password"
      value={formdata.password}
      onChange={changeHandler}
    />{errors.password&&<span className='text-danger fw-bold'>{errors.password}</span>}{/*/shows the error for the firstName*/}<br />

    <button type="submit" className='btn btn-primary'>Signup</button><br /><br />

    <p className="text-center">Already have an account?</p>
    <div className="text-center">
      <Link to="/login">Login</Link>
    </div>
  </div>
</form>


  )
    }
