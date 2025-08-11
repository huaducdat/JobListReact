import { click } from "@testing-library/user-event/dist/click";
import "./job-app.css";
import { useRef, useState } from "react";

function JobApp({ onAdd }) {
  const inputRef = useRef();
  const [flash, setFlash] = useState(false);
  const handleClick = () => {
    setFlash(true);
    addHandle();
  };
  const addHandle = () => {
    if (
      inputRef.current.value === null ||
      inputRef.current.value.trim() === ""
    ) {
      return;
    }
    onAdd(inputRef.current.value.trim());
    inputRef.current.value = "";
    inputRef.current.focus();
  };
  const handleAnimationEnd = () => {
    setFlash(false);
  };
  return (
    <div className="job-app">
      <label htmlFor="job-input">Job's name:</label>
      <input
        type="text"
        placeholder="Input name of Job..."
        minLength={1}
        id="job-input"
        ref={inputRef}
      />
      <button
        onClick={handleClick}
        onAnimationEnd={handleAnimationEnd}
        className={flash ? "animate" : ""}
      >
        Add
      </button>
    </div>
  );
}
export default JobApp;
