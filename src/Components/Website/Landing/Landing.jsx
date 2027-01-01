import { Container } from "react-bootstrap"

import { Link } from "react-router-dom"; // 7.6k (gzipped: 3k)

export default function Landing(){
    return (
         // <NavBar />
              <div className="d-flex align-items-center justify-content-between flex-wrap hand">
                <Container>
                  <div className="col-lg-5 col-md-8 col-12 text-md-start text-center">
                    <h1 className="display-2 fw-bold">شامبو نايس</h1>
        
                    <h5 style={{ color: "gray" }} className="fw-normal">
شيئ لطيف على البشرة والجلد
                    </h5>
        
                    <Link
                      to="/shop"
                      className="btn btn-primary mt-3 py-3 px-4 fw-bold text-light"
                    >
                      تسوق الآن
                    </Link>
                  </div>
                
                </Container>

              </div>
    )
}