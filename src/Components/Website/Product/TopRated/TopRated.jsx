import { faStar as regularStar } from "@fortawesome/free-regular-svg-icons"; //915 (gzipped: 570)

import { faStar as solid } from "@fortawesome/free-solid-svg-icons"; // 659 (gzipped: 441)

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"; // 7.6k (gzipped: 3.1k)

import Cart from "../../../../assets/Icons/cart.png";
import {NavLink} from "react-router-dom"

import ProductImage from "../../../../assets/images/Upload-PNG-HD-Image.png";
export default function TopRated(props) {
  const roundStars = Math.round(props.rating);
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


// return
// (
//   <NavLink
//     to={`/product/${props.id}`}
//     className="col-12 border-bottom d-flex align-items-center mb-2 text-decoration-none text-black"
//     style={{ gap: "12px" }}
//   >
//     {/* الصورة */}
//     <div
//       className="col-4"
//       style={{
//         height: "140px",
//         flexShrink: 0,
//         backgroundImage:`url('${props.img || ProductImage}')`,
//         backgroundPosition: "center",
//         backgroundSize: "contain",
//         backgroundRepeat: "no-repeat",
//       }}
//     ></div>

//     {/* المعلومات */}
//     <div
//       className="flex-grow-1 d-flex flex-column justify-content-center"
//       style={{ minWidth: 0, gap: "8px" }}
//     >
//       <p className="text-truncate m-0" style={{ color: "gray" }}>
//         {props.title}
//       </p>

//       <p className="text-truncate text-black m-0">
//         {props.description}
//       </p>

//       <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
//         <div>
//           {showGoldStars}
//           {showEmptyStars}

//           <div className="d-flex align-items-center gap-2 mt-2">
//             <h5 className="m-0 text-primary">{props.discount}$</h5>

//             <h6
//               className="m-0"
//               style={{
//                 color: "gray",
//                 textDecoration: "line-through",
//               }}
//             >
//               {props.price}$
//             </h6>
//           </div>
//         </div>

//         <div className="border p-2 rounded">
//           <img src={Cart} alt="cart" width="20px" />
//         </div>
//       </div>
//     </div>
//   </NavLink>


// );

  
  return (
    // <Container className="mt-3">

    <NavLink to={`/product/${props.id}`} className="col-12 border-bottom d-flex align-items-start flex-wrap mb-2">
      <div
        className="col-md-4 col-12"
        style={{
          backgroundImage: `url('${props.img}')`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          height: "170px",
        }}
      ></div>

      <div className="m-1 col-md-7 col-12 rounded p-3 h-100 d-flex flex-column justify-content-between"></div>
      <div>
        a
        <p className="text-truncate" style={{ color: "gray" }}>
          {props.title}
        </p>
        <p className="text-truncate text-black">{props.description}</p>
      </div>

      <div className="d-flex align-items-center justify-content-between pt-4  ">
          {/* {showGoldStars}
          {showEmptyStars} */}

          <div className="px-5 py-4 position-relative">
            <div
              alt=""
              className="w-100"
              style={{
                backgroundImage: `url('${props.img || ProductImage}')`,
                backgroundPosition: "center",
                backgroundSize: "cover",
                height: "170px",
                width: "100%",
              }}
            ></div>
          </div>

          <div className="d-flex align-items-center justify-content-between pt-4">
            <div>
              {showGoldStars}

              {showEmptyStars}

              <div className="d-flex align-items-center gap-3">
                <h5 className="m-0 text-primary">{props.discount}$</h5>

                <h6
                  className="m-0"
                  style={{ color: "gray", textDecoration: "line-through" }}
                >
                  {props.price}$
                </h6>
              </div>
            </div>

            <div className="border p-2 rounded">
              <img src={Cart} alt="cart" width="20px " />
            </div>
        </div>
      </div>
    </NavLink>
  );


  
}





////////////////////////////////////






// import { faStar as regularStar } from "@fortawesome/free-regular-svg-icons";
// import { faStar as solid } from "@fortawesome/free-solid-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// import Cart from "../../../../assets/Icons/cart.png";
// import ProductImage from "../../../../assets/images/Upload-PNG-HD-Image.png";
// import { NavLink } from "react-router-dom";

// export default function TopRated(props) {
//   const stars = Math.min(Math.round(props.rating || 0), 5);

//   return (
//     <NavLink
//       to={`/product/${props.id}`}
//       className="d-flex align-items-center gap-3 border-bottom py-3 text-decoration-none text-black"
//       style={{ minWidth: 0 }}
//     >
//       {/* الصورة */}
//       <div
//         className="col-4"
//         style={{
//           height: "120px",
//           flexShrink: 0,
//         }}
//       >
//         <img
//           src={props.img || ProductImage}
//           alt={props.title}
//           style={{
//             width: "100%",
//             height: "100%",
//             objectFit: "cover",
//             borderRadius: "8px",
//           }}
//         />
//       </div>

//       {/* معلومات المنتج */}
//       <div
//         className="d-flex flex-column justify-content-center flex-grow-1"
//         style={{ minWidth: 0, gap: "8px" }}
//       >
//         <p className="m-0 text-truncate fw-bold">
//           {props.title}
//         </p>

//         <p
//           className="m-0 text-truncate"
//           style={{ color: "gray", fontSize: "14px" }}
//         >
//           {props.description}
//         </p>

//         {/* النجوم */}
//         <div>
//           {Array.from({ length: 5 }).map((_, index) => (
//             <FontAwesomeIcon
//               key={index}
//               icon={index < stars ? solid : regularStar}
//               style={{
//                 color: index < stars ? "gold" : "black",
//                 fontSize: "14px",
//               }}
//             />
//           ))}
//         </div>

//         {/* السعر والسلة */}
//         <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
//           <div className="d-flex align-items-center gap-2">
//             <h6 className="m-0 text-primary">
//               {props.discount}$
//             </h6>

//             <small
//               style={{
//                 color: "gray",
//                 textDecoration: "line-through",
//               }}
//             >
//               {props.price}$
//             </small>
//           </div>

//           <img src={Cart} alt="cart" width="20" />
//         </div>
//       </div>
//     </NavLink>
//   );
// }
