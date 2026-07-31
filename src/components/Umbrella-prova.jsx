import { useState } from "react";

const Umbrella = ({ status, progressiveNumber, selectedUmbrellasCounter, handleClick }) => {
  const umbrellaStateColors = {
    free: "#27F542",
    selected: "#E7F527",
    booked: "#D94123",
  };
  
  const [clickableState, setClickableState] = useState('auto');

  const setClickableStateValue = () => {
    // let clickableState;
    if(status === 'booked') {
      // clickableState = 'none';
      setClickableState('none');
    } if(selectedUmbrellasCounter >=3 && status === 'free') {
      // clickableState = 'none';
      setClickableState('none');
    } else if(selectedUmbrellasCounter >=3 && status === 'selected') {
      // clickableState = 'auto';
      setClickableState('auto');
    }
    // else {
    //   clickableState = 'auto';
    // }
    console.log(progressiveNumber, clickableState);
    // return clickableState;
  }

  const executeClickAction = () => {
    handleClick(progressiveNumber);
    setClickableStateValue();
  }

  return (
    <div
      className="umbrella"
      style={{
        backgroundColor: umbrellaStateColors[status],
        // pointerEvents: status === "booked" || selectedUmbrellasCounter >= 3 ? "none" : "auto",
        pointerEvents: clickableState,
      }}
      onClick={() => {
        // handleClick(progressiveNumber);
        // setClickableStateValue;
        executeClickAction();
      }}
    >
      {progressiveNumber}
    </div>
  );
};

export default Umbrella;
