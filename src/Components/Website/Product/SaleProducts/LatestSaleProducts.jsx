import { useEffect, useState } from "react";
import { Axios } from "../../../../Api/axios";
import { LatestSale } from "../../../../Api/Api";
import Product from "./Product";
import { Container } from "react-bootstrap";

import SkeletonShow from "../../Skeleton/Skeleton";

export default function LatestSaleProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLaoding] = useState(true);

  useEffect(() => {
    Axios.get(`${LatestSale}`)
      .then((res) => setProducts(res.data))
      .finally(() => setLaoding(false));
  }, []);

  //   useEffect(() => {
  //   Axios.get(LatestSale).then((res) => {
  //     console.log(res.data);
  //     setProducts(res.data);
  //   });
  // }, []);

  const productsShow = products.map((product) => (
    <Product
      title={product.title}
      description={product.description}
      img={product.images?.[0]?.image || null}
      // sale={product.sale}
      sale
      price={product.price}
      discount={product.discount}
      rating={product.rating}
      // rating={3}
      col="3"
            id={product.id}

    />
  ));

  return (
    <Container>
      <h1 className="mt-5"> Latest Sale Products </h1>
      <div className="d-flex align-items-stretch justify-content-center flex-wrap mt-5 row-gap mb-5">
        {loading ? (
          <>
           <SkeletonShow  height="300px" length="5" classess="col-lg-3 col-md-6 col-12"/>
          </>
        ) : (
          productsShow
        )}
      </div>
    </Container>
  );
}
