import { useEffect, useRef, useState } from "react";
import { Form } from "react-bootstrap";
import { Axios } from "../../../Api/axios";
import { Cat, } from "../../../Api/Api";
import LoadingSubmit from "../../../Components/Loading/Loading";

export default function AddCategory() {
 
    const [title , setTitle] = useState("");
    const [image , setImage] = useState("");
  const [loading, setLoading] = useState(false);
    //ref
    const focus = useRef("");

  //handel Submite
  async function HandelSubmit(e) {
    setLoading(true);
    e.preventDefault();
    const form = new FormData();
    form.append("title" , title);
        form.append("image" , image)

    try {
      const res = await Axios.post(`${Cat}/add`, form) ;
     
      window.location.pathname = "/dashboard/categories";
    } catch (err) {
      setLoading(false);
      console.log(err);
    }
  }

   // handel focus ( ref)
    useEffect(() =>
    {
  focus.current.focus();
    },[])


  return (
    <>
      {loading && <LoadingSubmit />}
      <Form className="bg-white w-100 mx-2 p-3" onSubmit={HandelSubmit}>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Form.Label>Title </Form.Label>
          <Form.Control
          ref={focus}
            type="text"
            placeholder="Title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3"  controlId="exampleForm.ControlInput2">
          <Form.Label>Image</Form.Label>
          <Form.Control
            type="file"
            onChange={(e) => setImage(e.target.files.item(0))}
          />
        </Form.Group>

       

        <button
          disabled={
            title.length > 1 
         
              ? false
              : true
          }
          className="btn btn-primary"
        >
          Save
        </button>
      </Form>
    </>
  );
}
