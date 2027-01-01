import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { baseURL, REGISTER } from "../../../Api/Api";
import LoadingSubmit from "../../../Components/Loading/Loading";
import Cookie from "cookie-universal";
import "./Auth.css";
import Form from "react-bootstrap/Form";
import { Navigate, useNavigate } from "react-router-dom";



export default function Register() {
  //state
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

    const navigate = useNavigate();

 
  //loading
  const[loading , setLoading] = useState(false);

   //cookies
   const cookie =Cookie();



  //err
  const[err , setErr] =useState("");

    //ref
    const focus = useRef("");


  //handel form change
  function handlChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

     //handel focus (ref)
     useEffect(() => {
   focus.current.focus();
     } ,[] )
  

  //handel submite
  async function handeleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
       const res =  await axios.post(`${baseURL}/${REGISTER}`, form);
      setLoading(false);
       const token = res.data.token;
       cookie.set("e-commerce" , token);
      navigate("/dashboard/users" ,{ replace:true});
    } catch (err) {
      setLoading(false);
     if(err.response && err.response.status === 422){
      setErr("Email is already been taken");
     }
     else{
      setErr('Internal Server ERR');
     }
    }
  }
  return (
    <>
    { loading && <LoadingSubmit/>}
    <div className="container">
     <div className="row" style={{height:"100vh"}}>
        <form className="form " onSubmit={handeleSubmit}>
          <h1 className="title-Register">Register Now</h1>
          <div className="custom-form">
       

        <Form.Group className="form-custom" controlId="exampleForm.ControlInput1">
                <Form.Control
                ref={focus}
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handlChange}
                  required
                />
                <Form.Label>name:</Form.Label>
              </Form.Group>

       
       
       
        <Form.Group className="form-custom" controlId="exampleForm.ControlInput2">
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handlChange}
                  required
                />
                <Form.Label>Email:</Form.Label>
              </Form.Group>



               <Form.Group className="form-custom" controlId="exampleForm.ControlInput3">
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handlChange}
                  minLength="6"
                  required
                />
                <Form.Label>password:</Form.Label>
              </Form.Group>

          <button className="btn btn-primary">Register</button>

           <div className="google-btn">
                <a href="http://127.0.0.1:8000/login-google">
                  <div className="google-icon-wrapper">
                    <img
                      className="google-icon"
                      src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Logo_2013_Google.png"
                       />
                  </div>
                  <p className="btn-text">
                    <b>Register in with google</b>
                  </p>
                </a>
              </div>
          { err !== "" && <span className="error">{err}</span>}
          </div>
        </form>
      </div>
    </div>
    </>
  );
}
