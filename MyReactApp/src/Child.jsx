import React from "react";

export default function Child({ name, setApiData }) {

  const fetchBooks = async () => {
    try {
      const response = await fetch("https://openlibrary.org/search.json?q=javascript");
      const json = await response.json();

      //Extract the first book title from a search of JavaScript Books
      const firstTitle = json.docs[0]?.title || "No results found";

      //Send data back to Parent
      setApiData(firstTitle);

    } catch (error) {
      setApiData("Error fetching data");
    }
  };

  return (
    <div className="child-container">
      <h3>Search</h3>

      <p>Hello, {name}! Click to fetch a book title about JavaScript.</p>

      <button onClick={fetchBooks}>
        Search Topic
      </button>
    </div>
  );
}