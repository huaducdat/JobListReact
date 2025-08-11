import logo from "./logo.svg";
import "./App.css";
import JobApp from "./components/JobApp";
import { useEffect, useState } from "react";
import List from "./components/List";

function App() {
  const [lstJob, setLst] = useState([]);
  const addJob = (name) => {
    if (!name.trim()) return;
    setLst((prev) => [...prev, { jobName: name.trim(), done: false }]);
  };
  useEffect(() => {
    console.log("lstJob updated: ", lstJob);
    localStorage.setItem("JobList", JSON.stringify(lstJob));
  }, [lstJob]);

  const removeJob = (index) => {
    setLst((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleJob = (index) => {
    setLst((prev) =>
      prev.map((jb, i) => (i === index ? { ...jb, done: !jb.done } : jb))
    );
  };

  return (
    <>
      <JobApp onAdd={addJob} />
      <List list={lstJob} onRemove={removeJob} onToggle={toggleJob} />
    </>
  );
}

export default App;
