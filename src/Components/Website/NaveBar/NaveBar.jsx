import { useContext, useEffect, useState } from "react";
import { Form, Container } from "react-bootstrap"; //8.6k (gzipped: 3.4k)

import { Link } from "react-router-dom"; // 7.6k (gzipped: 3k)
import { Axios } from "../../../Api/axios";
import { CAT } from "../../../Api/Api";

import Logo from "../../../Assets/images/Logo.png";
import Cart from "../../../Assets/Icons/Cart.png";

import Profile from "../../../Assets/Icons/Profile.png";
import StringSlice from "../../../helpers/StringSlice";
import SkeletonShow from "../Skeleton/Skeleton";

import { Cartt } from "../../../Context/CartChangerContext";

import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import PlusMinusBtn from "../../../Components/Website/Btns/PlusMinusBtn";

export default function NavBar() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  // const [getDataAgain , setGetDataAgain ] = useState(false);

  const { isChange } = useContext(Cartt);
  console.log(isChange);

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [count, setCount] = useState(5);

  useEffect(() => {
    Axios.get(`${CAT}`)
      .then((res) => setCategories(res.data.slice(-8)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const getProducts = JSON.parse(localStorage.getItem("product")) || [];
    setProducts(getProducts);
  }, [isChange]);

  const handelDelete = (id) => {
    const filterProduct = products.filter((product) => product.id !== id);
    setProducts(filterProduct);
    localStorage.setItem("product", JSON.stringify(filterProduct));
  };

  const changeCount = (id, btnCount) => {
    const getProducts = JSON.parse(localStorage.getItem("product")) || [];

  const findProduct = getProducts.find((product) => product.id === id);
  findProduct.count = btnCount;
      localStorage.setItem("product", JSON.stringify(getProducts));
  }


  const productsShow = products?.map((product, key) => (
    <div className="mb-4 position-relative" key={key}>
      <button
        type="button"
        onClick={() => handelDelete(product.id)}
        className="position-absolute top-0 end-0 rounded-circle  d-flex 
      align-items-center justify-content-center bg-danger text-white border-0"
        style={{ width: "20px", height: "20px", cursor: "pointer" }}
      >
        <FontAwesomeIcon width="10px" icon={faXmark} />
      </button>
      <div className="d-flex align-items-start gap-2 flex-wrap">
        <img
          src={product.images?.[0]?.image || "/Logo.png"}
          height={"80px"}
          style={{ objectFit: "cover" }}
          className="rounded col-sm-3 col-12"
          alt="img"
        />

        <div className="col-sm-6 col-12">
          <h6>{product.title}</h6>

          <p className="m-0 text-truncate">{product.description}</p>

          <div className="d-flex align-items-center gap-3">
            <h5 className="m-0 text-primary">{product.discount}$</h5>

            <h6
              className="m-0"
              style={{
                color: "gray",

                textDecoration: "line-through",
              }}
            >
              {product.price}$
            </h6>
          </div>
        </div>

        <PlusMinusBtn
          count={product.count || 1}
          id={product.id}
          setCount={setCount}
          changeCount={changeCount}
        />
      </div>
    </div>
  ));

  const categoriesShow = categories.map((category) => (
    <Link
      to={`/category/${category.id}`}
      className="m-0 category-title text-black"
    >
      {StringSlice(category.title, 15)}
    </Link>
  ));

  return (
    <>
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Cart </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {products.length === 0 ? (
            <p className="text-center m-0">السلة فارغة </p>
          ) : (
            productsShow
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary">Checkout</Button>
        </Modal.Footer>
      </Modal>

      <nav className="py-3">
        <Container>
          <div className="d-flex align-items-center justify-content-between flex-wrap">
            <Link className="col-3" to="/">
              <img width="200px" src={Logo} alt="logo" />
            </Link>

            <div className="col-12 col-md-6 order-md-2 order-3 mt-md-0 mt-3 position-relative ">
              <Form.Control
                type="Search"
                className="form-control custom-search py-3 rounded-0"
                placeholder="بحث عن المنتج"
              />

              <h3
                className="btn btn-primary position-absolute top-0 end-0 h-100 line-height m-0 px-4 rounded-0 d-flex align-items-center

              justify-content-center"
              >
                بحث
              </h3>
            </div>

            <div className="col-3 d-flex align-items-center justify-content-end gap-4 order-md-3 order-1">
              <div onClick={handleShow}>
                <img width="30px" src={Cart} alt="Cart" />
              </div>

              <Link to="/profile">
                <img width="35px" src={Profile} alt="Cart" />
              </Link>
            </div>
          </div>

          <div className="mt-3">
            <div className="d-flex align-items-center justify-content-start gap-5 flex-wrap">
              {loading ? (
                <SkeletonShow
                  length="8"
                  height="30px"
                  width="80px"
                  classess="col-2"
                />
              ) : (
                categoriesShow
              )}
              <Link className="text-black categoy-title" to="/categories">
                Show All
              </Link>
            </div>
          </div>
        </Container>
      </nav>
    </>
  );
}
