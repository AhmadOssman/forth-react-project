import { useEffect, useState } from "react";
import { Axios } from "../../../Api/axios";
import { Link } from "react-router-dom";
import { Pro, PRO } from "../../../Api/Api";
import TableShow from "../../../Components/Dashboard/Table";

export default function Products() {
  const [products, setProducts] = useState([]);

  //paginations
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(3);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);

  console.log(products);
  //get all categories
  useEffect(() => {
    setLoading(true);
    Axios.get(`/${PRO}?page=${page}&limit=${limit}`)
      .then((data) => {
        setProducts(data.data.data);
        setTotal(data.data.total);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [limit, page]);

  const header = [
    {
      key: "images",
      name: "Images",
    },

    {
      key: "title",
      name: "Title",
    },
    {
      key: "description",
      name: "Description",
    },
    {
      key: "price",
      name: "Price",
    },
    {
      key: "rating",
      name: "Rating",
    },
     {
      key: "stock",
      name: "Stock",
    },
     {
      key: "created_at",
      name: "Created",
    },{
      key: "updated_at",
      name: "Updated",
    },
  ];

  async function handeleDelete(id) {
    try {
      const res = await Axios.delete(`${Pro}/${id}`);
      setProducts((prev) => prev.filter((item) => item.id !== id));
      console.log(res);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="bg-white  w-100 p-2">
      <div className="d-flex align-items-center justify-content-between">
        <h1>Products Page</h1>
        <Link className="btn btn-primary" to="/dashboard/category/add">
          Add Products
        </Link>
      </div>
      <TableShow
        setLimit={setLimit}
        page={page}
        limit={limit}
        setPage={setPage}
        header={header}
        data={products}
        delete={handeleDelete}
        loading={loading}
        total={total}
        search="title"
                searchLink={Pro}
        
      />
    </div>
  );
}
