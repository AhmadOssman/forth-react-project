import { Axios } from "../../../Api/axios";
import { useContext, useEffect, useState } from "react";
import { Container } from "react-bootstrap";
// import { useRef } from "react";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/image-gallery.css";
// import type { GalleryItem, ImageGalleryRef } from "react-image-gallery";
import { useParams } from "react-router-dom";
import { CART, Pro } from "../../../Api/Api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar as solid } from "@fortawesome/free-solid-svg-icons"; // 659 (gzipped: 441)
import { faStar as regularStar } from "@fortawesome/free-regular-svg-icons"; //915 (gzipped: 570)
import Cart from "../../../assets/Icons/cart.png";
import SkeletonShow from "../../../Components/Website/Skeleton/Skeleton";
import { Cartt } from "../../../Context/CartChangerContext";
import PlusMinusBtn from "../../../Components/Website/Btns/PlusMinusBtn";

export default function SingleProduct() {
  const [product, setProduct] = useState({});
  const [count, setCount] = useState(5);
  // const [error, setError] = useState("");
  const [loadingCart, setLoadingCart] = useState(false);

  //console.log(count);
  const [productImages, setProductIages] = useState([]);
  const [loading, setLaoding] = useState(true);
  const { setIsChange } = useContext(Cartt);
  const { id } = useParams();

  const roundStars = Math.round(product.rating);
  const stars = Math.min(roundStars, 5);
  const showGoldStars = Array.from({ length: stars }).map((_, index) => (
    <FontAwesomeIcon key={index} icon={solid} style={{ color: "gold" }} />
  ));
  const showEmptyStars = Array.from({ length: 5 - stars }).map((_, index) => (
    <FontAwesomeIcon
      key={index}
      icon={regularStar}
      style={{ color: "black" }}
    />
  ));

  useEffect(() => {
    Axios.get(`${Pro}/${id}`)
      .then((res) => {
        (setProductIages(
          res.data[0].images.map((img) => {
            return { original: img.image, thumbnail: img.image };
          }),
        ),
          setProduct(res.data[0]));
      })
      .finally(() => setLaoding(false));
  }, []);

  const checkStok = async () => {
    try {
      setLoadingCart(true);
      const getItems = JSON.parse(localStorage.getItem("product")) || [];
      const productCount = getItems.filter((items) => items.id == id)?.[0]?.count;
      console.log(productCount)
      await Axios.post(`${CART}/check`, {
        product_id: product.id,
        count: count +( productCount ? productCount :0),
      });
      return true;
    } catch (err) {
      console.log(err);
      return false;
    } finally {
      setLoadingCart(false);
    }
  };

  const handeleSave = async () => {
    const check = await checkStok();
    if (check) {
      const getItems = JSON.parse(localStorage.getItem("product")) || [];
      const productExist = getItems.findIndex((pro) => pro.id == id);
      console.log(productExist);
      if (productExist !== -1) {
        if (getItems[productExist].count) {
          getItems[productExist].count += count;
        } else {
          getItems[productExist].count = count;
        }
      } else {
        if (count > 1) {
          product.count = count;
        }
        getItems.push(product);
      }

      localStorage.setItem("product", JSON.stringify(getItems));
      setIsChange((prev) => !prev);
    }
  };

  //ref
  // function MyGallery() {
  //   const galleryRef = useRef<ImageGalleryRef>(null);

  return (
    <Container className="mt-5">
      <div className="d-flex align-items-start flex-wrap row-gap-5">
        {loading ? (
          <>
            <div className="col-lg-4 col-md-6 col-12">
              <SkeletonShow height="250px" length="1" classess="col-12" />
              <div className="col-12 d-flex mt-1">
                <SkeletonShow height="100px" length="1" classess="col-4" />
                <SkeletonShow height="100px" length="1" classess="col-4" />
                <SkeletonShow height="100px" length="1" classess="col-4" />
              </div>
            </div>
            <div className="col-lg-8 col-md-6 col-12">
              <div className="ms-g-5">
                <SkeletonShow
                  height="20px"
                  length="1"
                  classess="col-lg-8 col-12"
                />
                <SkeletonShow
                  height="210px"
                  length="1"
                  classess="col-lg-8 col-12 mt-2"
                />

                <hr className="col-lg-8 col-12" />

                <div className="d-flex align-items-center justify-content-between col-lg-8 col-12">
                  <SkeletonShow
                    height="20px"
                    length="1"
                    classess="col-4 mt-2"
                  />
                  <SkeletonShow
                    height="20px"
                    length="1"
                    classess="col-4 mt-2"
                  />
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="col-lg-4 col-md-6 col-12">
              <ImageGallery
                //   ref={galleryRef}
                items={productImages}
                // onSlide={(index) => console.log("Slid to", index)}
              />
            </div>
            <div className="col-lg-8 col-md-6 col-12">
              <div className="ms-5">
                <h1>{product.title}</h1>
                <p style={{ color: "gray" }}>{product.About}</p>
                <h3 className="fw-normal"> {product.description}</h3>

                <div className="d-flex align-items-center justify-content-between pt-4 border-top flex-wrap">
                  <div>
                    {product.stock === 1 && (
                      <p className="text-danger">there is only 1 left </p>
                    )}
                    {showGoldStars}

                    {showEmptyStars}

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

                  <div className="d-flex align-items-center gap-4">
                    <PlusMinusBtn setCount={(data) => setCount(data)} />

                    <div onClick={handeleSave} className="border p-2 rounded">
                      {loadingCart ? (
                        "loading"
                      ) : (
                        <img src={Cart} alt="cart" width="20px" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </Container>
  );
}
