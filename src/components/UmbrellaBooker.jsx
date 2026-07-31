import { useState } from "react";
import Umbrella from "./Umbrella";

const UmbrellaBooker = () => {

  // Initialize the 12 umbrellas as an array of objects.
  // Each umbrella starts as "free" and has a unique progressive number (1-12).
  // The function is only executed once, on the first render.
  const [umbrellas, setUmbrellas] = useState(() => {
    const temp = [];
    for (let i = 0; i < 12; i++) {
      temp.push({ status: "free", progressiveNumber: i+1 });
    }
    return temp;
  });

  // Derived values: instead of keeping separate state for these counts,
  // we recalculate them on every render directly from "umbrellas".
  // This avoids state duplication and keeps them always in sync.
  const selectedUmbrellas = umbrellas.filter(umbrella => umbrella.status === 'selected');
  const bookedUmbrellas = umbrellas.filter(umbrella => umbrella.status === 'booked');

  // Warning message shown when the user reaches the max selection limit (3).
  const showUmbrellasMessage = () => {
    return "You cannot select other more umbrellas (max 3)!";
  }

  // Handles a click on a single umbrella: toggles its status
  // between "free" and "selected". Booked umbrellas are not clickable
  // (handled via pointerEvents in the Umbrella component).
  const handleUmbrellaClick = (progressiveNumber) => {

    const umbrellasUpdated = umbrellas.map(umbrella => {
      if(umbrella.progressiveNumber === progressiveNumber) {
        const umbrellaStatus = umbrella.status === 'free' ? 'selected' : 'free';
        return {...umbrella, status: umbrellaStatus}
      } else {
        return umbrella;
      }
    });
    
    setUmbrellas(umbrellasUpdated);

  };

  // Confirms the booking: turns every "selected" umbrella into "booked".
  // "free" umbrellas stay free, and already "booked" umbrellas stay booked
  // (booking is final and cannot be reverted from here).
  const handleConfirmedBookings = () => {

    const umbrellasUpdated = umbrellas.map(umbrella => {
      let umbrellaStatus;
      if(umbrella.status === 'selected') {
        umbrellaStatus = 'booked';
      } else if(umbrella.status === 'free') {
        umbrellaStatus = 'free';
      } else {
        umbrellaStatus = 'booked';
      }
      return {...umbrella, status: umbrellaStatus};
    });

    setUmbrellas(umbrellasUpdated);

  }

  // Resets every umbrella back to "free", regardless of its current status.
  const handleReset = () => {

    const umbrellasUpdated = umbrellas.map(umbrella => {
      return {...umbrella, status: 'free'};
    });

    setUmbrellas(umbrellasUpdated);

  }

  return (
    <div id="container">
      <h1>Umbrellas Booker</h1>
      {/* Render one <Umbrella /> per array item, passing down
          only the data it needs to display itself and react to clicks. */}
      <div id="umbrella-template">
        {umbrellas.map((umbrella) => (
          <Umbrella
            key={`umbrella-${umbrella.progressiveNumber}`}
            status = {umbrella.status}
            progressiveNumber={umbrella.progressiveNumber}
            selectedUmbrellasCount={selectedUmbrellas.length}
            handleClick={handleUmbrellaClick}
          />
        ))}
      </div>
      <div id="umbrellas-legenda">
        <h4>Umbrella's legenda</h4>
        <p>
          <span style={{color: '#27F542'}}>free</span>
          <span> | </span>
          <span style={{color: '#E7F527'}}>selected</span>
          <span> | </span>
          <span style={{color: '#D94123'}}>booked</span>
        </p>
      </div>
      {/* Live counters and totals, derived from "umbrellas" state above. */}
      <h4>Selected umbrellas (not booked): {selectedUmbrellas.length}</h4>
      <h4>Booked umbrellas: {bookedUmbrellas.length}</h4>
      <h4>Total to pay for selected umbrellas: {selectedUmbrellas.length * 15} €</h4>
      <h4>Total to pay for booked umbrellas: {bookedUmbrellas.length * 15} €</h4>
      <h4>Total to pay: {(selectedUmbrellas.length + bookedUmbrellas.length) * 15} €</h4>
      {/* Warning shown only when the 3-umbrella limit is reached. */}
      {selectedUmbrellas.length >= 3 && <h4>{showUmbrellasMessage()}</h4>}
      <button id="umbrella-booking-btn" onClick={handleConfirmedBookings}>Confirm booking</button>
      <button id="umbrella-reset" onClick={handleReset}>Reset</button>
    </div>
  );
};

export default UmbrellaBooker;
