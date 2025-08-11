import "./list.css";
function List({ list = [], onRemove, onToggle }) {
  if (!list || list.length === 0) {
    return (
      <section className="job-list">
        <h1>Job List</h1>
        <p>Have no Job.</p>
      </section>
    );
  }
  return (
    <section className="job-list">
      <h1>Job List</h1>
      <ol>
        {list.map((job, i) => (
          <li key={i} className="job-item">
            <p>{job.jobName}</p>
            <div className="acts">
              <label>
                <input
                  type="checkbox"
                  className="toggle"
                  checked={job.done}
                  onChange={() => onToggle(i)}
                />
                {job.done ? "Done" : "Not Yet"}
              </label>
              <button type="button" onClick={() => onRemove(i)}>
                Remove
              </button>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
export default List;
