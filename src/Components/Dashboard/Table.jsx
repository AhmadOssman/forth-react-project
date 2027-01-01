import { Form, Table } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { Axios } from "../../Api/axios";
import PaginatedItems from "./Pagination/pagination";
import { useEffect, useState } from "react";
import TransformDate from "../../helpers/TransformDate";

export default function TableShow(props) {
  const currentUser = props.currentUser || {
    name: "",
  };

  const [search, setSearch] = useState("");
  const [date, setDate] = useState("");

  const [filtredData, setFiltredData] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);

  const filterDateByDate =
    date.length !== 0
      ? props.data.filter((item) => TransformDate(item.created_at) === date)
      : props.data;

  const filterSearchByDate =
    date.length !== 0
      ? filtredData.filter((item) => TransformDate(item.created_at) === date)
      : filtredData;

  const showWhichData =
    search.length > 0 ? filterSearchByDate : filterDateByDate;

  async function getSearcheData() {
    try {
      const res = await Axios.post(
        `${props.searchLink}/search?title=${search}`,
      );
      setFiltredData(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setSearchLoading(false);
    }
  }

  useEffect(() => {
    const debounce = setTimeout(() => {
      search.length > 0 ? getSearcheData() : setSearchLoading(false);
    }, 500);

    return () => clearTimeout(debounce);
  }, [search]);

  const headerShow = props.header.map((item) => (
    <th key={item.key}>{item.name}</th>
  ));
  // console.log(data);

  const dataShow = showWhichData.map((item, key) => (
    <tr key={key}>
      <td>{item.id}</td>
      {props.header.map((item2, key2) => (
        <td key={key2}>
          {item2.key === "image" ? (
            <img width="50px" src={item[item2.key]} alt="" />
          ) : item2.key === "images" ? (
            <div className="d-flex align-items-center justify-content-start gap-2 flex-wrap">
              {item[item2.key].map((img) => (
                <img width="50px" src={img.image} alt="" />
              ))}
            </div>
          ) : item2.key === "created_at" || item2.key === "updated_at" ? (
            TransformDate(item[item2.key])
          ) : item[item2.key] === "1995" ? (
            "admin"
          ) : item[item2.key] === "2001" ? (
            "User"
          ) : item[item2.key] === "1996" ? (
            "Writer"
          ) : item[item2.key] === "1999" ? (
            "Product Manager"
          ) : (
            item[item2.key]
          )}
          {currentUser && item[item2.key] === currentUser.name && " (you)"}
        </td>
      ))}
      <td>
        <div className="d-flex align-items-center gap-2">
          <Link to={`${item.id}`}>
            <FontAwesomeIcon
              fontSize="20px"
              color="green"
              icon={faPenToSquare}
            />
          </Link>
          {currentUser.name !== item.name && (
            <FontAwesomeIcon
              onClick={() => props.delete(item.id)}
              fontSize="20px"
              color="red"
              cursor={"pointer"}
              icon={faTrash}
            />
          )}
        </div>
      </td>
    </tr>
  ));
  return (
    <>
      <div className="col-3">
        <Form.Control
          className="my-2"
          type="search"
          aria-label=" input example"
          placeholder="search"
          onChange={(e) => {
            setSearch(e.target.value);
            setSearchLoading(true);
          }}
        ></Form.Control>
      </div>

      <div className="col-5">
        <Form.Control
          className="my-2"
          type="date"
          aria-label=" input example"
          placeholder="search"
          onChange={(e) => {
            setDate(e.target.value);
            // setSearchLoading(true);
          }}
        ></Form.Control>
      </div>

      <Table
        className="table-shadow rounded overflow-hidden text-white"
        striped
        bordered
        hover
      >
        <thead className="px-2">
          <tr>
            <th className="f-cairo ">id</th>
            {headerShow}

            <th className="f-cairo text-black">Action </th>
          </tr>
        </thead>
        <tbody>
          {props.loading ? (
            <tr className="text-center">
              <td colSpan={12}> Loading... </td>
            </tr>
          ) : searchLoading ? (
            <tr className="text-center">
              <td colSpan={12}> Searching... </td>
            </tr>
          ) : (
            dataShow
          )}
        </tbody>
      </Table>

      <div className="d-flex algin-items-center justify-content-end  flex-wrap">
        <div className="col-1.5">
          <Form.Select
            onChange={(e) => props.setLimit(e.target.value)}
            aria-label="Default select example"
          >
            <option value="3">3</option>
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="15">15</option>
          </Form.Select>
        </div>
        <PaginatedItems
          itemsPerPage={props.limit}
          data={props.data}
          setPage={props.setPage}
          total={props.total}
        />
      </div>
    </>
  );
}
