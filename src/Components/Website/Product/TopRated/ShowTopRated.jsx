import { useEffect, useState } from "react";
import { Axios } from "../../../../Api/axios";
import {  TopRatedApi } from "../../../../Api/Api";
// import Product from "../SaleProducts/Product";
import TopRated from "./TopRated"
import SkeletonShow from "../../Skeleton/Skeleton";
export default function ShowTopRated() {
  const [products, setProducts] = useState([]);
  const [loading, setLaoding] = useState(true);

  useEffect(() => {
    Axios.get(`${TopRatedApi}`)
      .then((res) => setProducts(res.data))
            // .then((res) => console.log("tooppppppppppppp" , res.data))
            

      .finally(() => setLaoding(false));
  }, []);
console.log("tttooopppApiiii" , TopRatedApi)


  const productsShow = products.map((product) => (
    <TopRated
      title={product.title}
      description={product.description}
      img={product.images?.[0]?.image || null}
      sale
      price={product.price}
      discount={product.discount}
      rating={product.rating}
      id={product.id}
      // rating={3}
    />
  ));

  return (
    // <Container>
    //   <h1 className="mt-5"> Latest Sale Products </h1>
    //   <div className="d-flex align-items-stretch justify-content-center flex-wrap mt-5 row-gap mb-5">
    //     {loading ? (
    //       <>
    //        <SkeletonShow  height="300px" length="5" classess="col-lg-3 col-md-6 col-12"/>
    //       </>
    //     ) : (
    //       productsShow
    //     )}
    //   </div>
    // </Container>


    <div className="col-md-6 col-12" style={{border:"2px solid #0D6EFD", 
      borderRadius:"8px",
      overflow:"hidden"
    }}>
<h1 className="text-center m-0 p-3 bg-primary text-white">Top Rated </h1>
<div className="p-5">
  
  {
  
    loading ? (
            <>
              <SkeletonShow
                height="800px"
                length="1"
                classess="col-12"
              />
            </>
          ) : (
  
  productsShow)
  }
  </div>

    </div>
  );
}
