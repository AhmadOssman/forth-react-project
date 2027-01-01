import { useEffect, useRef, useState } from "react";
import { Button, Form } from "react-bootstrap";

import LoadingSubmit from "../../../Components/Loading/Loading";
import { Axios } from "../../../Api/axios";
import { CAT, Pro } from "../../../Api/Api";
import { useNavigate } from "react-router-dom";
import uploadImg from "../../../assets/images/Upload-PNG-HD-Image.png";

export default function AddProduct() {
  const [form, setForm] = useState({
    category: "Select Category",
    title: "",
    description: "",
    price: "",
    discount: "",
    About: "",
  });

  const dummyForm = {
    category: "",
    title: "dummy",
    description: "dummy",
    price: "222",
    discount: "0",
    About: "About",
    stock:0,
  };
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);

  const [sent, setSent] = useState(false);
  const [id, setId] = useState();
  const nav = useNavigate();

  //ref
  const focus = useRef("");
  const openImage = useRef(null);
  const progress = useRef([]);
  const ids = useRef([]);
  console.log(ids);

  console.log(progress);

  // handel focus ( ref)
  useEffect(() => {
    focus.current.focus();
  }, []);

  function handelOpenImage() {
    openImage.current.click();
  }

  //get all categories
  useEffect(() => {
    Axios.get(`/${CAT}`)
      .then((data) => setCategories(data.data))
      .catch((err) => console.log(err));
  }, []);

  //handel Submite
  async function HandelEdite(e) {
    setLoading(true);
    e.preventDefault();

    try {
      // const data = new FormData();
      // data.append("category", form.category);
      // data.append("title", form.title);

      // data.append("description", form.description);

      // data.append("price", form.price);

      // data.append("discount", form.discount);

      // data.append("About", form.About);

      // for (let i = 0; i < images.length; i++) {
      //   data.append("images[]", images[i]);
      // }

      const res = await Axios.post(`${Pro}/edit/${id}`, form); //data

      nav("/dashboard/products");
    } catch (err) {
      setLoading(false);
      console.log(err);
    }
  }

  //handel submit form

  async function handelSubmitForm() {
    try {
      const res = await Axios.post(`${Pro}/add`, dummyForm);
      setId(res.data.id);
    } catch (err) {
      console.log(err);
    }
  }

  //handeleChange
  function handeleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSent(1);
    if (sent !== 1) {
      handelSubmitForm();
    }
  }

  //handel image change
  const j = useRef(-1);

  async function HandelImagesChange(e) {
    setImages((prev) => [...prev, ...e.target.files]);

    const imagesAsFiles = e.target.files;
    const data = new FormData(); //message data on back-end
    for (let i = 0; i < imagesAsFiles.length; i++) {
      j.current++;
      data.append("image", imagesAsFiles[i]);
      data.append("product_id", id);

      try {
        const res = await Axios.post("/product-img/add", data, {
          onUploadProgress: (ProgressEvent) => {
            const { loaded, total } = ProgressEvent;
            const percent = Math.floor((loaded * 100) / total);
            if (percent % 10 === 0) {
              progress.current[j.current].style.width = `${percent}%`;
              progress.current[j.current].setAttribute(
                "percent",
                `${percent}%`,
              );
            }
          },
        });
        ids.current[j.current] = res.data.id;
      } catch (err) {
        console.log(err);
      }
    }
  }

  //handel delet  image
  async function handelImageDelete(id, img) {
    const findId = ids.current[id];
    try {
      const res = await Axios.delete(`product-img/${findId}`);
      setImages((prev) => prev.filter((image) => image !== img));
      ids.current = ids.current.filter((i) => i !== findId);
      --j.current;
    } catch (err) {

      console.log(err);
    }
  }

  //maping
  const categoriesShow = categories.map((item, key) => (
    <option key={key} value={item.id}>
      {item.title}
    </option>
  ));

  const imagesShow = images.map((img, key) => (
    <div className="border p-2 w-100">
      <div className="d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center justify-content-start gap-2 ">
          <img src={URL.createObjectURL(img)} width="80px"></img>
          <div>
            <p className="mb-1">{img.name}</p>
            <p>
              {img.size / 1024 < 900
                ? (img.size / 1024).toFixed(2) + " KB"
                : (img.size / (1024 * 1024)).toFixed(2) + " MB"}
            </p>
          </div>
        </div>
        <Button onClick={() => handelImageDelete(key, img)} variant="danger">
          Delete
        </Button>
      </div>
      <div className="custom-progress mt-3">
        <span
          ref={(e) => (progress.current[key] = e)}
          className="inner-progress"
        ></span>
      </div>
    </div>
  ));

  return (
    <>
      {loading && <LoadingSubmit />}
      <Form className="bg-white w-100 mx-2 p-3" onSubmit={HandelEdite}>
        <Form.Group className="mb-3" controlId="category">
          <Form.Label>Category </Form.Label>
          <Form.Select
            ref={focus}
            placeholder="category..."
            value={form.category}
            onChange={handeleChange}
            name="category"
          >
            <option disabled>Select Category</option>

            {categoriesShow}
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3" controlId="title">
          <Form.Label>Title </Form.Label>
          <Form.Control
            type="text"
            placeholder="Title..."
            value={form.title}
            onChange={handeleChange}
            required
            name="title"
            disabled={!sent}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="description">
          <Form.Label>description </Form.Label>
          <Form.Control
            type="text"
            placeholder="description..."
            value={form.description}
            onChange={handeleChange}
            required
            name="description"
            disabled={!sent}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="price">
          <Form.Label>price </Form.Label>
          <Form.Control
            type="text"
            placeholder="price..."
            value={form.price}
            onChange={handeleChange}
            required
            name="price"
            disabled={!sent}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="discount">
          <Form.Label>discount </Form.Label>
          <Form.Control
            type="text"
            placeholder="discount..."
            value={form.discount}
            onChange={handeleChange}
            required
            name="discount"
            disabled={!sent}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="About">
          <Form.Label>About </Form.Label>
          <Form.Control
            type="text"
            placeholder="About..."
            value={form.About}
            onChange={handeleChange}
            required
            name="About"
            disabled={!sent}
          />
        </Form.Group>


  <Form.Group className="mb-3" controlId="About">
          <Form.Label>Stock </Form.Label>
          <Form.Control
            type="text"
            placeholder="stock..."
            value={form.stock}
            onChange={handeleChange}
            required
            name="stock"
            disabled={!sent}
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="images">
          <Form.Label>Images </Form.Label>
          <Form.Control
            ref={openImage}
            hidden
            multiple
            type="file"
            onChange={HandelImagesChange}
            disabled={!sent}
          />
        </Form.Group>
        <div
          onClick={handelOpenImage}
          className="d-flex align-items-center justify-content-start gap-2  py-3 rounder mb-2 w-100 flex-column "
          style={{
            border: !sent ? "2px dashed gray" : "2px dashed #0086fe",
            cursor: sent && "pointer",
          }}
        >
          <img
            src={uploadImg}
            alt="Upload Here"
            width="100px"
            style={{ filter: !sent && "grayscale(1)" }}
          />
          <p
            className="fw-bold mb-0"
            style={{ color: !sent ? "gray" : "#0086fe" }}
          >
            Upload Images
          </p>
        </div>
        <div className="d-flex align-items-start flex-column gap-2">
          {imagesShow}
        </div>
        <button
          // disabled={
          //   title.length > 1

          //     ? false
          //     : true
          // }
          className="btn btn-primary"
        >
          Save
        </button>
      </Form>
    </>
  );
}
