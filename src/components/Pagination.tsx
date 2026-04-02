import { useState } from 'react';

interface PaginationProps {
  totalItems: number;
  currentPage: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (itemsPerPage: number) => void;
}

export function Pagination({ 
  totalItems, 
  currentPage, 
  itemsPerPage, 
  onPageChange,
  onItemsPerPageChange 
}: PaginationProps) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  
  const pageNumbers = [];
  const maxVisible = 5;
  
  let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let endPage = Math.min(totalPages, startPage + maxVisible - 1);
  
  if (endPage - startPage + 1 < maxVisible) {
    startPage = Math.max(1, endPage - maxVisible + 1);
  }
  
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4 border-t border-gray-200">
      {/* Items per page selector */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold" style={{ color: '#334155' }}>Show:</span>
        <select
          value={itemsPerPage}
          onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
          className="border-2 border-gray-300 rounded-md px-3 py-2 text-sm font-bold"
          style={{ color: '#0f172a' }}
        >
          <option value={20}>20</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
          <option value={250}>250</option>
        </select>
        <span className="text-sm font-bold" style={{ color: '#334155' }}>items</span>
      </div>

      {/* Page info */}
      <div className="text-sm font-bold" style={{ color: '#334155' }}>
        Page {currentPage} of {totalPages} ({totalItems.toLocaleString()} items)
      </div>

      {/* Page navigation */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="px-3 py-2 rounded-md text-sm font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ 
            color: '#0f172a',
            backgroundColor: currentPage === 1 ? '#e5e7eb' : '#ffffff',
            border: '1px solid #d1d5db'
          }}
        >
          First
        </button>
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-2 rounded-md text-sm font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ 
            color: '#0f172a',
            backgroundColor: currentPage === 1 ? '#e5e7eb' : '#ffffff',
            border: '1px solid #d1d5db'
          }}
        >
          Previous
        </button>

        {pageNumbers.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`px-3 py-2 rounded-md text-sm font-bold transition-colors ${
              page === currentPage ? 'bg-blue-600 text-white' : ''
            }`}
            style={{ 
              color: page === currentPage ? '#ffffff' : '#0f172a',
              backgroundColor: page === currentPage ? '#2563eb' : '#ffffff',
              border: '1px solid #d1d5db'
            }}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-2 rounded-md text-sm font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ 
            color: '#0f172a',
            backgroundColor: currentPage === totalPages ? '#e5e7eb' : '#ffffff',
            border: '1px solid #d1d5db'
          }}
        >
          Next
        </button>
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="px-3 py-2 rounded-md text-sm font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ 
            color: '#0f172a',
            backgroundColor: currentPage === totalPages ? '#e5e7eb' : '#ffffff',
            border: '1px solid #d1d5db'
          }}
        >
          Last
        </button>
      </div>
    </div>
  );
}
