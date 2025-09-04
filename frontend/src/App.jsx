import { useEffect, useState } from "react";

function App() {
  const [research, setResearch] = useState([]);
  const [scholars, setScholars] = useState([]);

  useEffect(() => {
    // Fetch research
    fetch("http://localhost:3000/api/research")
      .then((res) => res.json())
      .then((data) => setResearch(data))
      .catch((err) => console.error(err));

    // Fetch scholars
    fetch("http://localhost:3000/api/scholars")
      .then((res) => res.json())
      .then((data) => setScholars(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Website</h1>

      <h2>📚 Research</h2>
      <ul>
        {research.map((r) => (
          <li key={r._id}>
            <strong>{r.title}</strong> ({r.year}) <br />
            {r.description} <br />
            {r.pdfLink && <a href={r.pdfLink} target="_blank">View PDF</a>}
          </li>
        ))}
      </ul>

      <h2>🎓 PhD Scholars</h2>
      <ul>
        {scholars.map((s) => (
          <li key={s._id}>
            <strong>{s.name}</strong> - {s.topic} <br />
            Joined: {s.yearJoined} <br />
            Email: {s.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
