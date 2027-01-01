import { useEffect, useState } from "react";
import { Axios } from "../../../../Api/axios";
import { Latest } from "../../../../Api/Api";
import SkeletonShow from "../../Skeleton/Skeleton";
import Product from "../SaleProducts/Product"; 

export default function ShowLatestProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLaoding] = useState(true);

  useEffect(() => {
    Axios.get(`${Latest}`)
      .then((res) => setProducts(res.data))
      .finally(() => setLaoding(false));
  }, []);

  const productsShow = products.map((product) => (
    <Product
      title={product.title}
      description={product.description}
      img={product.images?.[0]?.image || null}
      sale
      price={product.price}
      discount={product.discount}
      rating={product.rating}
      id={product.id}
      // rating={3}
      col="6"
    />
  ));

  return (
    <div className="col-md-6 col-12">
        <div className="ms-md-3 ">
      <h1> Latest  Products </h1>
      <div className="d-flex align-items-stretch justify-content-center flex-wrap mt-5 row-gap mb-4">
        {loading ? (
          <>
            <SkeletonShow
              height="300px"
              length="5"
              classess="col-md-6 col-12"
            />
          </>
        ) : (
          productsShow
        )}
      </div>
      </div>
    </div>
  );
}
