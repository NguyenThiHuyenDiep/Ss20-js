import React, { useReducer } from "react";

const initialState = 0;

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    default:
      return state;
  }
}

function Counter() {
  const [count, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Số đếm: {count}</h1>
      <button
        onClick={() => dispatch({ type: "increment" })}
        style={{
          padding: "10px 20px",
          margin: "10px",
          backgroundColor: "#e0e0e0",
          border: "2px solid gray",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "18px",
        }}
      >
        Tăng
      </button>
      <button
        onClick={() => dispatch({ type: "decrement" })}
        style={{
          padding: "10px 20px",
          margin: "10px",
          backgroundColor: "#e0e0e0",
          border: "2px solid gray",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "18px",
        }}
      >
        Giảm
      </button>
    </div>
  );
}

export default Counter;