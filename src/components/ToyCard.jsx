import React from "react";

// Presentational component for a single toy. All data comes in via the `toy`
// prop; the like/donate buttons report clicks back up through the callbacks.
function ToyCard({ toy, onLikeToy, onDeleteToy }) {
  return (
    <div className="card" data-testid="toy-card">
      <h2>{toy.name}</h2>

      <img
        src={toy.image}
        alt={toy.name}
        className="toy-avatar"
      />

      {/* Trailing {" "} keeps a literal space after "Likes" in the rendered
          text ("8 Likes ") to match the expected output format. */}
      <p>{toy.likes} Likes{" "}</p>

      <button
        className="like-btn"
        onClick={() => onLikeToy(toy.id)}
      >
        Like {"<3"}
      </button>

      <button
        className="del-btn"
        onClick={() => onDeleteToy(toy.id)}
      >
        Donate to GoodWill
      </button>
    </div>
  );
}

export default ToyCard;
