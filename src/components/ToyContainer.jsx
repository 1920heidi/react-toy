import React from "react";
import ToyCard from "./ToyCard";

// Lays out the grid of toys, mapping each toy object to a ToyCard and passing
// the like/delete callbacks straight through to it.
function ToyContainer({ toys, onLikeToy, onDeleteToy }) {
  return (
    <div id="toy-collection">
      {toys.map((toy) => (
        <ToyCard
          key={toy.id}
          toy={toy}
          onLikeToy={onLikeToy}
          onDeleteToy={onDeleteToy}
        />
      ))}
    </div>
  );
}

export default ToyContainer;
