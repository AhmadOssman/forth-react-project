import { Route, Routes } from "react-router-dom";
import "./App.css";
import HomePage from "./Pages/Website/HomePage/HomePage";
import Login from "./Pages/Auth/AuthOperations/Login";
import Register from "./Pages/Auth/AuthOperations/Register";
import Users from "./Pages/Dashboard/Users/Users";
import GoogleCallBack from "./Pages/Auth/AuthOperations/GoogleCallBack";
import Dashboard from "./Pages/Dashboard/Dashboard";
import RequireAuth from "./Pages/Auth/Protecting/RequireAuth";
import User from "./Pages/Dashboard/Users/User";
import AddUser from "./Pages/Dashboard/Users/AddUser";
import Writer from "./Pages/Dashboard/Writer";
import Err404 from "./Pages/Auth/Errors/404";
import RequireBack from "./Pages/Auth/Protecting/RequireBack";
import Categories from "./Pages/Dashboard/category/Categories";
import AddCategory from "./Pages/Dashboard/category/AddCategory";
import Category from "./Pages/Dashboard/category/Category";
import Products from "./Pages/Dashboard/Product/Products";
import AddProducts from "./Pages/Dashboard/Product/AddProducts";
import AddProduct from "./Pages/Dashboard/Product/AddProducts";
import UpdateProduct from "./Pages/Dashboard/Product/Product";
import Website from "./Pages/Website/Website";
import WebsiteCategories from "./Pages/Website/Categories/Categories";
import SingleProduct from "./Pages/Website/SingleProduct/SingleProduct";

function App() {
  return (
    <div className="App">
      <Routes>
        {/* public routes */}
        <Route element={<Website />} >
        <Route path="/" element={<HomePage />}></Route>
        <Route  path="/categories" element={<WebsiteCategories />}/>
        <Route path="/product/:id" element={<SingleProduct />} />
        </Route>
        <Route element={<RequireBack />}>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/register" element={<Register />}></Route>
        </Route>
        <Route path="/auth/google/callback" element={<GoogleCallBack />} />
        <Route path="/*" element={<Err404 />} />
        {/* protected routs */}
        <Route element={<RequireAuth allowedRole={["1996", "1995", "1999"]} />}>
          <Route path="/dashboard" element={<Dashboard />}>
            <Route element={<RequireAuth allowedRole={["1995"]} />}>
              <Route path="users" element={<Users />} />
              <Route path="users/:id" element={<User />} />
              <Route path="user/add" element={<AddUser />} />
            </Route>

            <Route element={<RequireAuth allowedRole={["1999", "1995"]} />}>
            {/* categories */}
              <Route path="categories" element={<Categories />} />
              <Route path="categories/:id" element={<Category />} />
              <Route path="category/add" element={<AddCategory />} />
            {/* products */}

              <Route path="products" element={<Products />} />
              <Route path="products/:id" element={<UpdateProduct />} />
              <Route path="product/add" element={<AddProduct />} />
                
            </Route>

            <Route element={<RequireAuth allowedRole={["1996", "1995"]} />}>
              <Route path="writer" element={<Writer />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
