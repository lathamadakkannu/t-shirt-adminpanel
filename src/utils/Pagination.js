import React from 'react';
import PropTypes from 'prop-types'; 

function Pagination({ currentPage, pageCount, setCurrentPage }) {
  const getPageNumbers = () => {
    const totalPageNumbers = 5; 
    const halfPageNumbers = Math.floor(totalPageNumbers / 2);
    let startPage = Math.max(0, currentPage - halfPageNumbers);
    let endPage = Math.min(pageCount - 1, startPage + totalPageNumbers - 1);

    if (endPage - startPage < totalPageNumbers - 1) {
      startPage = Math.max(0, endPage - totalPageNumbers + 1);
    }

    const pageNumbers = [];
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    if (startPage > 0) {
      pageNumbers.unshift(-1); 
      pageNumbers.unshift(0); 
    }
    if (endPage < pageCount - 1) {
      pageNumbers.push(-1);
      pageNumbers.push(pageCount - 1); 
    }

    return pageNumbers;
  };

  return (
    <div className="pagination">
      <div className="page-info">{`Page ${currentPage + 1} of ${pageCount}`}</div>
      <div className="page-numbers">
        {getPageNumbers().map((pageNumber, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(pageNumber)}
            className={currentPage === pageNumber ? 'active' : ''}
            disabled={pageNumber === -1}
          >
            {pageNumber === -1 ? '...' : pageNumber + 1}
          </button>
        ))}
      </div>
      {pageCount > 1 && (
        <div className="pagination-btns">
          <button
            className="pagination-btn"
            disabled={currentPage === 0}
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 0))}
          >
            Previous
          </button>
          <button
            className="pagination-btn"
            disabled={currentPage === pageCount - 1}
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, pageCount - 1))}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  pageCount: PropTypes.number.isRequired,
  setCurrentPage: PropTypes.func.isRequired,
};

export default Pagination;
