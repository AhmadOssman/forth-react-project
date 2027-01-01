import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { baseURL, LOGIN } from "../../../Api/Api";
import LoadingSubmit from "../../../Components/Loading/Loading";
import Cookie from "cookie-universal";
import "../../../Css/components/google.css";
import Form from "react-bootstrap/Form";
// import { replace, useNavigate } from "react-router-dom";

export default function Login() {
  //state
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  // const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  //cookies

  const cookie = Cookie();

  //err
  const [err, setErr] = useState("");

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
      const res = await axios.post(`${baseURL}/${LOGIN}`, {
        email: form.email,
        password: form.password,
      });
      setLoading(false);
      const token = res.data.token;
      const role = res.data.user.role;
      const go = role === '1995' ? 'users' : 'writer'
      cookie.set("e-commerce", token);
      window.location.pathname = `/dashboard/${go}`; 
      // window.location.pathname = "/users";
    } catch (err) {
      setLoading(false);
      if (err.response.status === 401) {
        setErr("Wrong Email Or Password");
      } else {
        setErr("Internal Server ERR");
      }
    }
  }
  return (
    <>
      {loading && <LoadingSubmit />}
      <div className="container">
        <div className="row" style={{height:"100vh"}}>
          <Form className="form " onSubmit={handeleSubmit}>
            <div className="custom-form">
               <h1 className="title-login">Login</h1>
              

              <Form.Group className="form-custom" controlId="exampleForm.ControlInput1">
                <Form.Control
                ref={focus}
                className="form-controler"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handlChange}
                  required
                />
                <Form.Label>Email:</Form.Label>
              </Form.Group>



               <Form.Group className="form-custom" controlId="exampleForm.ControlInput2">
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

             

              <button className="btn btn-primary">Login</button>
              <div className="google-btn">
                <a href={`http://127.0.0.1:8000/login-google`}>
                  <div className="google-icon-wrapper">
                    <img
                      className="google-icon"
                      src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Logo_2013_Google.png"
                    />
                  </div>
                  <p className="btn-text">
                    <b>Signe in with google</b>
                  </p>
                </a>
              </div>
              {err !== "" && <span className="error">{err}</span>}
            </div>
          </Form>
        </div>
      </div>
    </>
  );
}
