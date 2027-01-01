import "./Home.css";

import Landing from "../../../Components/Website/Landing/Landing";
import LatestSaleProducts from "../../../Components/Website/Product/SaleProducts/LatestSaleProducts";
import ShowTopRated from "../../../Components/Website/Product/TopRated/ShowTopRated";
import BeforeTopRated from "../../../Components/Website/BeforeTopRated/BeforeTopRated"

import  ShowLatestProducts  from "../../../Components/Website/Product/LatestProducts/ShowLatestProducts";
import { Container } from "react-bootstrap";
import Product from "../../../Components/Website/Product/SaleProducts/Product";
export default function HomePage() {
  return (
    <div>
      <Landing />
      <LatestSaleProducts />
      <BeforeTopRated />
      <Container>
        <div className="d-flex align-items-star flex-wrap mt-5">
          <ShowTopRated />
          <ShowLatestProducts />
          {/* <Product /> */}
        </div>
      </Container>
     
    </div>
  );
}
