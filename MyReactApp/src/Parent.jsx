import React, { useState } from "react";
import Child from "./Child";
import "./parent.css";

export default function Parent() {
  const [apiData, setApiData] = useState("Waiting for API data...");

  return (
    <div className="parent-container">
      <header className="header">
        <h1>Library Catalog</h1>
        <p className="subtitle">A simple book lookup system</p>
      </header>

      <section className="content">
        <h2>Search Result</h2>
        <p><strong>Book Title:</strong> {apiData}</p>

        <Child 
          name="Catalog" 
          setApiData={setApiData} 
        />
      </section>
    </div>
  );
}