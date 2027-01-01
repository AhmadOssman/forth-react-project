import { useEffect, useRef, useState } from "react";
import { Button, Form } from "react-bootstrap";

import LoadingSubmit from "../../../Components/Loading/Loading";
import { Axios } from "../../../Api/axios";
import { CAT, Pro } from "../../../Api/Api";
import { useNavigate, useParams } from "react-router-dom";
import uploadImg from "../../../assets/images/Upload-PNG-HD-Image.png";

export default function UpdateProduct() {
  const [form, setForm] = useState({
    category: "Select Category",
    title: "",
    description: "",
    price: "",
    discount: "",
    About: "",
    stock:0,
  });

  const [images, setImages] = useState([]);
  const [imagesFromServer, setImagesFromServer] = useState([]);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [idsFromServer, setIdsFromServer] = useState([]);

  console.log(idsFromServer);

  const { id } = useParams();
  const nav = useNavigate();

  //ref
  const focus = useRef("");
  const openImage = useRef(null);
  const progress = useRef([]);
  const ids = useRef([]);

  console.log(progress);

  // handel focus ( ref)
  useEffect(() => {
    focus.current.focus();
  }, []);

  //get data
  useEffect(() => {
    Axios.get(`/${Pro}/${id}`)
      .then((data) => {
        setForm(data.data[0]);
        setImagesFromServer(data.data[0].images);
        console.log(data);
      })

      .catch((err) => console.log(err));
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

  //handel edite
  async function HandelEdite(e) {
    setLoading(true);
    e.preventDefault();

    try {
      for (let i = 0; i < idsFromServer.length; i++) {
        await Axios.delete(`product-img/${idsFromServer[i]}`).then((data) =>
          console.log(data),
        );
      }

      await Axios.post(`${Pro}/edit/${id}`, form); //data

      nav("/dashboard/products");
    } catch (err) {
      setLoading(false);
      console.log(err);
    }
  }

  //handeleChange
  function handeleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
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

  //handel delet  image from server
  async function handelImageDeleteFromServer(id) {
    setImagesFromServer((prev) => prev.filter((img) => img.id !== id));
    setIdsFromServer((prev) => {
      return [...prev, id];
    });
    // try {
    //   await Axios.delete(`product-img/${id}`).then((data) => console.log(data));
    // } catch (err) {
    //   console.log(err);
    // }
  }

  //handel delet  image
  async function handelImageDelete(id, img) {
    const findId = ids.current[id];
    try {
      await Axios.delete(`product-img/${findId}`).then((data) =>
        console.log(data),
      );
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

  const imagesFromServerShow = imagesFromServer.map((img, key) => (
    <div key={key} className="border p-2  col-2 position-relative">
      <div className="d-flex align-items-center justify-content-start gap-2 ">
        <img alt="" src={img.image} className="w-100"></img>
      </div>

      <div
        style={{ cursor: "pointer" }}
        className="position-absolute top-0 end-0 bg-danger rounded text-white"
      >
        <p
          className="py-1 px-2 m-0"
          onClick={() => handelImageDeleteFromServer(img.id)}
        >
          x
        </p>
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
          />
        </Form.Group>
        <div
          onClick={handelOpenImage}
          className="d-flex align-items-center justify-content-start gap-2  py-3 rounder mb-2 w-100 flex-column "
          style={{
            border: " 2px dashed #0086fe",
            cursor: "pointer",
          }}
        >
          <img
            src={uploadImg}
            alt="Upload Here"
            width="100px"
            // style={{ filter:  "grayscale(1)"  }}
          />
          <p className="fw-bold mb-0" style={{ color: "#0086fe" }}>
            Upload Images
          </p>
        </div>

        <div className="d-flex align-items-start flex-wrap gap-2">
          {imagesFromServerShow}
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
