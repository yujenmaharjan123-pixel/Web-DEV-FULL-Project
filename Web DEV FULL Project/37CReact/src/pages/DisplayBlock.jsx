import React from 'react'
import { useState } from 'react';
const DisplayBlock = () => {
const [isVisible, setIsVisible] = useState(true);
return (
    <div>
    <button onClick={() => setIsVisible(!isVisible)}>change</button>

    <div className={'h-10 bg-red-500'}>
        this is a division
    </div>
    <div className={`h-10 bg-green-500 ${isVisible ? 'block' : 'hidden'}`}>
    this is a division
  </div>

</div>
   
);
}

export default DisplayBlock;