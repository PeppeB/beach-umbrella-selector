// Presentational ("dumb") component: it has no state of its own.
// Everything it needs (status, its own number, the selection count,
// and the click handler) comes from props set by the parent UmbrellaBooker.
const Umbrella = ({ status, progressiveNumber, selectedUmbrellasCount, handleClick }) => {

  // Maps each possible status to its display color.
  const umbrellaStateColors = {
    free: "#27F542",
    selected: "#E7F527",
    booked: "#D94123",
  };
  
  // Decides whether this umbrella should react to clicks.
  // - Booked umbrellas are never clickable.
  // - Free umbrellas become non-clickable once the 3-umbrella limit is reached.
  // - Selected umbrellas stay clickable even at the limit, so the user
  //   can still deselect them (toggle back to free).
  function setClickableState() {
    let clickableState;
    if(status === 'booked') {
      clickableState = 'none';
    } else if(selectedUmbrellasCount >=3 && status === 'free') {
      clickableState = 'none';
    } else if(selectedUmbrellasCount >=3 && status === 'selected') {
      clickableState = 'auto';
    } else {
      clickableState = 'auto';
    }
    
    return clickableState;
  }

  return (
    <div
      className="umbrella"
      style={{
        backgroundColor: umbrellaStateColors[status],
        pointerEvents: setClickableState(),
      }}
      onClick={() => handleClick(progressiveNumber)}
    >
      {progressiveNumber}
    </div>
  );
};

export default Umbrella;
