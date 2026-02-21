import React, {useState} from 'react'

const Counter = () => {
    const [count, setCount] = useState(0);
    const increase = () => {
    if (count < 10) {
        setCount(count + 1 );
    }
};

const decrease = () => {
    if (count > 0) {
        setCount(count - 1);
    }
};
  return (

    <div>
      <button onClick={increase}>Click
        +
      </button>
      <button onClick={decrease}>Click -</button>
    </div>
  );
};

export default Counter
