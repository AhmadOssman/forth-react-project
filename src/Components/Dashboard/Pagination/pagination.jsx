import ReactPaginate from "react-paginate";
//import ReactDOM from 'react-dom';
import "./pagination.css";

export default function PaginatedItems({ itemsPerPage, total, setPage }) {
  const pageCount = total / itemsPerPage;   //data.length 
  console.log(pageCount);
  return (
    <>
      <ReactPaginate
        breakLabel="..."
        nextLabel=" >>"
        onPageChange={(e) => setPage(e.selected + 1)}
        pageRangeDisplayed={2}
        pageCount={pageCount}
        previousLabel="<<"
        renderOnZeroPageCount={null}
        containerClassName="Custom-pagination d-flex algin-items-center justify-content-end"
        pageLinkClassName="pagination-tag-anchor mx-2  text-secondary rounded-circle"
        activeClassName="bg-primary text-white rounded-circle "
      />
    </>
  );
}
