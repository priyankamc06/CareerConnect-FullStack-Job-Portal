import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("Find a role that moves your career forward.");
  const [loading, setLoading] = useState(true);

  async function loadJobs() {
    setLoading(true);
    try {
      const params = new URLSearchParams({ search, location });
      const response = await fetch(`${API}/jobs?${params}`);
      if (!response.ok) throw new Error("Unable to load jobs");
      setJobs(await response.json());
      setMessage("Find a role that moves your career forward.");
    } catch {
      setMessage("Could not connect to the API. Start the backend and MongoDB, then refresh.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadJobs(); }, []);

  function handleSubmit(event) {
    event.preventDefault();
    loadJobs();
  }

  return (
    <main>
      <nav className="nav">
        <a className="brand" href="/">Career<span>Connect</span></a>
        <span className="nav-note">Opportunities start here</span>
      </nav>

      <section className="hero">
        <p className="eyebrow">YOUR NEXT CHAPTER STARTS TODAY</p>
        <h1>Find work that<br /><span>works for you.</span></h1>
        <p className="hero-copy">Explore opportunities, discover great teams, and take the next step in your career.</p>
        <form className="search-panel" onSubmit={handleSubmit}>
          <label>
            <span>Role or keyword</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="e.g. Python Developer" />
          </label>
          <label>
            <span>Location</span>
            <input value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. Bengaluru" />
          </label>
          <button type="submit">Search jobs</button>
        </form>
      </section>

      <section className="results">
        <div className="section-heading">
          <div><p className="eyebrow">EXPLORE OPPORTUNITIES</p><h2>Latest openings</h2></div>
          <span className="count">{jobs.length} jobs found</span>
        </div>
        {loading ? <p className="notice">Loading opportunities…</p> :
          jobs.length ? <div className="job-grid">{jobs.map(job => (
            <article className="job-card" key={job._id}>
              <div className="card-top"><span className="company-mark">{job.company?.slice(0, 1)?.toUpperCase()}</span><span className="tag">{job.type}</span></div>
              <h3>{job.title}</h3>
              <p className="company">{job.company}</p>
              <p className="location">⌖ {job.location}</p>
              <p className="description">{job.description}</p>
              <div className="skills">{(job.skills || []).slice(0, 4).map(skill => <span key={skill}>{skill}</span>)}</div>
              <button className="text-button" onClick={() => setMessage("Job applications will be enabled after you register and sign in. The API already supports authenticated applications.")}>View opportunity <span>→</span></button>
            </article>
          ))}</div> : <p className="notice">No jobs found yet. Recruiters can add the first opening through the API.</p>}
        <p className="status" role="status">{message}</p>
      </section>
      <footer>© {new Date().getFullYear()} CareerConnect · Built by Priyanka M C</footer>
    </main>
  );
}
