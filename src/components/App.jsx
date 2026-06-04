import React, { useEffect, useState } from "react";
import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

// Base URL for the json-server backend (see `npm run server` -> port 3001).
const BASE_URL = "http://localhost:3001";

function App() {
  // `toys` is the single source of truth for the toy list. It lives here in
  // App (the closest common ancestor) so it can be passed down to the form,
  // the container, and each card.
  const [toys, setToys] = useState([]);

  // `showForm` toggles the visibility of the "Create a toy" form. The Header's
  // "Add a Toy" button flips this value.
  const [showForm, setShowForm] = useState(false);

  // GET /toys once on initial mount to populate the page with all toys.
  useEffect(() => {
    fetch(`${BASE_URL}/toys`)
      .then((res) => res.json())
      .then((data) => setToys(data));
  }, []);

  // POST /toys to create a new toy, then add the saved toy (with its
  // server-assigned id) to state so a new ToyCard renders immediately.
  function addToy(newToy) {
    fetch(`${BASE_URL}/toys`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newToy),
    })
      .then((res) => res.json())
      .then((savedToy) => setToys((current) => [...current, savedToy]));
  }

  // PATCH /toys/:id with the incremented like count, then swap the updated toy
  // into state. We map over the existing array so the toy keeps its position
  // and the order of the page is preserved.
  function likeToy(id) {
    const toy = toys.find((t) => t.id === id);

    fetch(`${BASE_URL}/toys/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ likes: toy.likes + 1 }),
    })
      .then((res) => res.json())
      .then((updatedToy) => {
        setToys((current) =>
          current.map((t) => (t.id === id ? updatedToy : t))
        );
      });
  }

  // DELETE /toys/:id to "donate" the toy, then filter it out of state so its
  // card is removed from the DOM.
  function deleteToy(id) {
    fetch(`${BASE_URL}/toys/${id}`, {
      method: "DELETE",
    }).then(() => {
      setToys((current) => current.filter((t) => t.id !== id));
    });
  }

  return (
    <div>
      <Header showForm={showForm} onToggleForm={() => setShowForm((s) => !s)} />

      {/* Only render the form once the user opts in via "Add a Toy". */}
      {showForm && <ToyForm onAddToy={addToy} />}

      <ToyContainer toys={toys} onLikeToy={likeToy} onDeleteToy={deleteToy} />
    </div>
  );
}

export default App;
