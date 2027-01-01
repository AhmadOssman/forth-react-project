import { Container } from "react-bootstrap";
import Shampo from "../../../assets/images/shampo.jpg";
import { Link } from "react-router-dom";
import "./Before.css";

export default function BeforeTopRated() {
  return (
    <section className="before-top-rated">
      <div className="wave wave-one"></div>
      <div className="wave wave-two"></div>

      <Container className="before-top-rated-container">
        <div className="before-top-rated-content">
          <span className="before-top-rated-badge">
            Hair Care
          </span>

          <h1>Shampo Pert</h1>

          <h5>Gentle care for your hair and skin</h5>

          <p>
            اكتشف منتجات العناية بالشعر والبشرة واحصل على العناية
            التي تستحقها.
          </p>

          <Link
            to="/shop"
            className="before-top-rated-button"
          >
            تسوق الآن
          </Link>
        </div>

        <div className="before-top-rated-image">
          <img src={Shampo} alt="Shampo" />
        </div>
      </Container>
    </section>
  );
}