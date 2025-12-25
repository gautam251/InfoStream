import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './Pagination.css';

function Pagination({ total_page }) {
  const { pn } = useParams();
  const page = Number(pn);
  const nav = useNavigate();

  const handleReplace = (newPage) => {
    if (newPage >= 1 && newPage <= total_page) {
      nav(`/page/${newPage}`);
    }
  };

  return (
    <div className="pagination">
      {page > 1 && (
        <a
          onClick={() => handleReplace(page - 1)}
          className="prev"
          href="#"
        >
          « Previous
        </a>
      )}

      {/* Active Page */}
      <a href="#" className="active">
        {page}
      </a>

      {page < total_page && (
        <a
          onClick={() => handleReplace(page + 1)}
          className="next"
          href="#"
        >
          Next »
        </a>
      )}
    </div>
  );
}

export default Pagination;
