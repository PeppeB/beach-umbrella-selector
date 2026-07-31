import { useState } from "react";

const UmbrellaBooker = () => {

    // const umbrellaStateColors = {
    //     free: '#FFFFFF',
    //     selected: '#E7F527',
    //     booked: '#D94123',
    // };

    // const [umbrellaState, setUmbrellaState] = useState(umbrellaStateColors.free);

    return (
        <div id='container'>
          <div id="umbrella-template">
            <div className='umbrella'>1</div>
            <div className='umbrella'>2</div>
            <div className='umbrella'>3</div>
            <div className='umbrella'>4</div>
            <div className='umbrella'>5</div>
            <div className='umbrella'>6</div>
            <div className='umbrella'>7</div>
            <div className='umbrella'>8</div>
            <div className='umbrella'>9</div>
            <div className='umbrella'>10</div>
            <div className='umbrella'>11</div>
            <div className='umbrella'>12</div>
          </div>
          <button id="umbrella-booking-btn">Confirm booking</button>
      </div>
    )
}

export default UmbrellaBooker;