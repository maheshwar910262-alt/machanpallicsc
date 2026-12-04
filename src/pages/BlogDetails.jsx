
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getBlog } from "../services/api";

export default function BlogDetails() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setBlog(null);
    setError("");

    getBlog(slug)
      .then(setBlog)
      .catch(() => setError("ఈ Blog అందుబాటులో లేదు."));
  }, [slug]);

  useEffect(() => {
    if (blog) {
      document.title = blog.seo_title || blog.title;
    }

    return () => {
      document.title = "KMR Village Services";
    };
  }, [blog]);

  if (error) return <main className="section">{error}</main>;
  if (!blog) return <main className="section">Loading Blog...</main>;

  return (
    <main className="section">
      <Link to="/blogs">← All Blogs</Link>

      <div style={{ maxWidth: "850px", margin: "30px auto" }}>
        <span className="tag">{blog.category}</span>

        <h1>{blog.title}</h1>

        {blog.published_at && (
          <small>
            Published: {new Date(blog.published_at).toLocaleDateString("en-IN")}
          </small>
        )}

        {blog.image && (
          <img
            src={blog.image}
            alt={blog.title}
            style={{
              width: "100%",
              maxHeight: "420px",
              objectFit: "cover",
              marginTop: "20px",
              borderRadius: "12px",
            }}
          />
        )}

        <article
          style={{
            marginTop: "25px",
            lineHeight: 1.9,
            whiteSpace: "pre-wrap",
          }}
        >
          {blog.content}
        </article>
      </div>
    </main>
  );
}
