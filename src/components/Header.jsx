import React from "react";

// Header shows the Toy Tales banner and an "Add a Toy" button that toggles the
// create-toy form. The toggle state lives in App; this component just reports
// the click via onToggleForm and reflects the current state in its label.
function Header({ showForm, onToggleForm }) {
  return (
    <div id="toy-header">
      <img
        src="https://fontmeme.com/permalink/180719/67429e6afec53d21d64643101c43f029.png"
        alt="toy header"
      />
      <br />
      <button onClick={onToggleForm}>
        {showForm ? "Close Form" : "Add a Toy"}
      </button>
    </div>
  );
}

export default Header;
