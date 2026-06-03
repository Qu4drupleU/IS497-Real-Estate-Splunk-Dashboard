import React from 'react';
import Header from './components/Headers';
import DataDisplay from './components/DataDisplay';

function App() {
  return (
    <div className="container">
      <Header className="header" />
      <div className="content">
        <DataDisplay />
      </div>
    </div>
  );
}

export default App;
