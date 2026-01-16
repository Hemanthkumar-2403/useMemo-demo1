import React, { useState, useMemo } from "react";

function Parent() {
  // state
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // input change handler
  function handleTextChange(event) {
    setText(event.target.value);
  }

  // button click handler
  function handleCountIncrement() {
    setCount(count + 1);
  }

  // expensive logic
  function expensiveCalculation(num) {
    console.log("Expensive calculation running...");
    let total = 0;

    for (let i = 0; i < 100000000; i++) {
      total += num;
    }

    return total;
  }

  // memoized result (runs only when count changes)
  const result = useMemo(function () {
    return expensiveCalculation(count);
  }, [count]);

  return (
    <>
      <input
        value={text}
        onChange={handleTextChange}
        placeholder="Type here"
      />

      <h2>Count: {count}</h2>
      <h3>Result: {result}</h3>

      <button onClick={handleCountIncrement}>
        +
      </button>
    </>
  );
}

export default Parent;
