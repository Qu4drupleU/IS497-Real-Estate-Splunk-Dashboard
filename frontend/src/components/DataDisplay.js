// DataDisplay.js
import React, { useState } from 'react';
import RunQuery from './RunQuery';
import Pagination from './Pagination';

function DataDisplay() {
    const [data, setData] = useState(null);
    const [error, setError] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);

    // Function to be called when data is fetched
    const handleDataFetched = (fetchedData, fetchError) => {
        if (fetchError) {
            setError('Failed to fetch data.');
            setData(null);
        } else {
            setData(fetchedData);
            setError('');
        }
    };

    // Calculate the current items to display based on pagination
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = data ? data.slice(indexOfFirstItem, indexOfLastItem) : [];

    // Change page handler
    const paginate = pageNumber => setCurrentPage(pageNumber);

    return (
    <div>
      <div className="query-form">
        <RunQuery onDataFetched={handleDataFetched} />
      </div>
      {error && <p>Error: {error}</p>}
      <div className="results">
        {data && currentItems.length > 0 ? (
          <>
            <pre>{JSON.stringify(currentItems, null, 2)}</pre>
            <Pagination
              itemsPerPage={itemsPerPage}
              totalItems={data.length}
              paginate={paginate}
            />
          </>
        ) : (
          <p>No data to display</p>
        )}
      </div>
    </div>
  );
}

export default DataDisplay;
