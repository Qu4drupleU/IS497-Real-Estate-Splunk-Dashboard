// RunQuery.js
import React, { useState } from 'react';
import { fetchData } from "../services/backendService";
import '../styles.css';
function RunQuery({ onDataFetched }) {
    const [inputQuery, setInputQuery] = useState('sourcetype=""');

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const data = await fetchData(inputQuery);
            console.log("Data fetched:", data);
            onDataFetched(data, null);
        } catch (error) {
            console.error("Error fetching data:", error);
            onDataFetched(null, error);
        }
    };

    return (
  <div className="run-query-container">
    <form onSubmit={handleSubmit}>
      <label>
        Query:
        <input
          className="run-query-input"
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          style={{ color: "grey"}}
        />
      </label>
      <button className="run-query-submit" type="submit">Submit</button>
    </form>
  </div>
);
}

export default RunQuery;
