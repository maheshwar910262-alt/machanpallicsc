
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBlogs } from "../services/api";

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getBlogs()
      .then(setBlogs)
      .catch(() => setError("Blogs load కాలేదు. మళ్లీ ప్రయత్నించండి."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="section">
      <div className="section-heading">
        <span className="tag">KMR CSC INFORMATION</span>
        <h1>Latest Blogs & Updates</h1>
        <p>ప్రభుత్వ సేవలు, విద్య, గ్రామ సమాచారం గురించి ఉపయోగకరమైన Articles.</p>
      </div>

      {loading && <p>Loading blogs...</p>}
      {error && <p>{error}</p>}

      <div className="services-grid">
        {blogs.map((blog) => (
          <article className="service-card" key={blog.id}>
            {blog.image && (
              <img
                src={blog.image}
                alt={blog.title}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "190px",
                  objectFit: "cover",
                }}
              />
            )}

            <small>{blog.category}</small>
            <h3>{blog.title}</h3>
            <p>{blog.excerpt}</p>

            <Link
              className="service-link"
              to={`/blogs/${blog.slug}`}
            >
              Read More →
            </Link>
          </article>
        ))}
      </div>

      {!loading && !error && blogs.length === 0 && (
        <p>ప్రస్తుతం Published Blogs లేవు.</p>
      )}
    </main>
  );
}
