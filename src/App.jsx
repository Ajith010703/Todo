import { useState } from "react";
import "./App.css";
import Hero from "./components/Hero";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  const savedList = JSON.parse(localStorage.getItem("to-do-list"));
  const defaultList = [
    { name: "Learn React", id: 1, checked: false },
    { name: "Workout for 1 hour", id: 2, checked: false },
    { name: "Wash new dress", id: 3, checked: false },
  ];

  const [List, setList] = useState(savedList || defaultList);
  const [newItem, setNewItem] = useState("");
  const [search, setSearch] = useState("");

  function saveToLocalStorage(updatedList) {
    localStorage.setItem("to-do-list", JSON.stringify(updatedList));
  }

  function addItems(name) {
    const id = List.length ? List[List.length - 1].id + 1 : 1;
    const newEntry = { id, name, checked: false };
    const updatedList = [...List, newEntry];
    setList(updatedList);
    saveToLocalStorage(updatedList);
  }

  function handleDelete(id) {
    const updatedList = List.filter((item) => item.id !== id);
    setList(updatedList);
    saveToLocalStorage(updatedList);
  }

  function handleCheck(id) {
    const updatedList = List.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    setList(updatedList);
    saveToLocalStorage(updatedList);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!newItem.trim()) return;
    addItems(newItem);
    setNewItem("");
  }

  return (
    <>
      <Header title="MY TO-DO LIST" desc="Developed in React" />
      <Hero
        List={List}
        handleCheck={handleCheck}
        handleDelete={handleDelete}
        newItem={newItem}
        setNewItem={setNewItem}
        handleSubmit={handleSubmit}
        search={search}
        setSearch={setSearch}
      />
      <Footer length={List.length} />
    </>
  );
}

export default App;
