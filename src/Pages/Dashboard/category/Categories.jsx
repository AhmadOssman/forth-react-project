import { useEffect, useState } from "react";
import { Axios } from "../../../Api/axios";
import { Link } from "react-router-dom";
import { Cat, CAT } from "../../../Api/Api";
import TableShow from "../../../Components/Dashboard/Table";
import { Form } from "react-bootstrap";

export default function Categories() {
  const [categories, setCategories] = useState([]);

  //paginations
  const [page, setPage] = useState(1);

  const [limit, setLimit] = useState(3);

  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(false);

  //get all categories
  useEffect(() => {
    setLoading(true);

    Axios.get(`/${CAT}?limit=${limit}&page=${page}`)
      .then((data) => {
        setCategories(data.data.data);
        setTotal(data.data.total);
        console.log(data.data);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [limit, page]);

  const header = [
    {
      key: "title",
      name: "title",
    },
    {
      key: "image",
      name: "image",
    },
    {
      key: "created_at",
      name: "Created",
    },
    {
      key: "updated_at",
      name: "Updated",
    },
  ];

  async function handeleDelete(id) {
    try {
      const res = await Axios.delete(`${Cat}/${id}`);
      setCategories((prev) => prev.filter((item) => item.id !== id));
      console.log(res);
    } catch (err) {
      console.log(err);
    }
  }
  return (
    <div className="bg-white  w-100 p-2">
      <div className="d-flex align-items-center justify-content-between">
        <h1>Categories Page</h1>
        <Link className="btn btn-primary" to="/dashboard/category/add">
          Add Categories
        </Link>
      </div>

      {/* <Form.Control
             className="my-2"
             type="search"
             aria-label=" input example"
             placeholder="search"
             value={search}
             onChange={(e)=>setSearch(e.target.value)}
           ></Form.Control> */}

      <TableShow
        page={page}
        setLimit={setLimit}
        limit={limit}
        header={header}
        data={categories}
        delete={handeleDelete}
        setPage={setPage}
        loading={loading}
        total={total}
        search="title"
        searchLink={Cat}
      />
    </div>
  );
}
