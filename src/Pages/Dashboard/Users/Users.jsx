import { useEffect, useState } from "react";
import { USER, USERS } from "../../../Api/Api";
import { Axios } from "../../../Api/axios";
import { Link } from "react-router-dom";
import TableShow from "../../../Components/Dashboard/Table";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState("");

  //paginations
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(3);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);

  //get current user
  useEffect(() => {
    Axios.get(`/${USER}`).then((res) => setCurrentUser(res.data));
    // .catch((err) => console.log(err));
  }, []);

  //get all users
  useEffect(() => {
    setLoading(true);

    Axios.get(`/${USERS}?page=${page}&limit=${limit}`)
      .then((data) => {
        setUsers(data.data.data);
        setTotal(data.data.total);
      })

      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [limit, page]);

  const header = [
    {
      key: "name",

      name: "Username",
    },
    {
      key: "email",

      name: "Email",
    },

    {
      key: "role",

      name: "Role",
    },
     {
      key: "created_at",
      name: "Created",
    },{
      key: "updated_at",
      name: "Last Login",
    },
  ];
  //filter current user
  // const userFilter = users.filter((user) => user.id !== currentUser.id);

  //handel delete
  async function handeleDelete(id) {
    try {
      const res = await Axios.delete(`${USER}/${id}`);
      setUsers((prev) => prev.filter((item) => item.id !== id));
      console.log(res);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="bg-white  w-100 px-4 py-3 rounded shadow-sm">
      <div className="d-flex align-items-center justify-content-between">
        <h1>Users Page</h1>
        <Link className="btn btn-primary" to="/dashboard/user/add">
          Add User
        </Link>
      </div>
      <TableShow
        limit={limit}
        setLimit={setLimit}
        header={header}
        data={users}
        // delete={USER}
        currentUser={currentUser}
        delete={handeleDelete}
        page={page}
        setPage={setPage}
        loading={loading}
        total={total}
        search="name"
                searchLink={USER}
        

      />
    </div>
  );
}
