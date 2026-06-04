import React, { useState } from "react";

// Controlled form for creating a new toy. The `name` and `image` inputs are
// driven by local state; on submit we hand a new toy object up to App via
// onAddToy (inverse data flow) and clear the fields.
function ToyForm({ onAddToy }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newToy = {
      name,
      image,
      likes: 0, // new toys always start with 0 likes (per lab spec)
    };

    onAddToy(newToy);

    setName("");
    setImage("");
  }

  return (
    <div className="container">
      <form className="add-toy-form" onSubmit={handleSubmit}>
        <h3>Create a toy!</h3>

        <input
          type="text"
          name="name"
          placeholder="Enter a toy's name..."
          className="input-text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br />

        <input
          type="text"
          name="image"
          placeholder="Enter a toy's image URL..."
          className="input-text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <br />

        {/* A <button type="submit"> (not <input>) so its label is real text
            content, matching how it's queried in the UI and tests. */}
        <button type="submit" className="submit">
          Create New Toy
        </button>
      </form>
    </div>
  );
}

export default ToyForm;