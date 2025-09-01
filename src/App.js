import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [listItem, setListItem] = useState(() => {
    // ✅ load from localStorage when app starts
    const savedList = localStorage.getItem("listItems");
    return savedList ? JSON.parse(savedList) : [];
  });

  const [inputText, setInputText] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleClick = () => {
    if (inputText.trim() === "") return;

    if (editIndex !== null) {
      // update existing item
      const updatedList = [...listItem];
      updatedList[editIndex] = inputText;
      setListItem(updatedList);
      setEditIndex(null);
    } else {
      // add new item
      setListItem([...listItem, inputText]);
    }

    setInputText("");
  };

  const handleDelete = (deleteIndex) => {
    const updatedList = listItem.filter((_, index) => index !== deleteIndex);
    setListItem(updatedList);
    if (editIndex === deleteIndex) {
      setEditIndex(null);
      setInputText("");
    }
  };

  const handleEdit = (index) => {
    setInputText(listItem[index]);
    setEditIndex(index);
  };

  // ✅ save to localStorage whenever listItem changes
  useEffect(() => {
    localStorage.setItem("listItems", JSON.stringify(listItem));
  }, [listItem]);

  return (
    <div className="container">
      <div className="App">
        <input
          type="text"
          className="inputfeild"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button onClick={handleClick}>
          {editIndex !== null ? "Update" : "Add +"}
        </button>
      </div>

      <div className="list-container">
        {listItem.map((item, index) => (
          <div key={index} className="list-items">
            <li>{item}</li>
            <button onClick={() => handleEdit(index)}>Edit</button>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
