import { Link } from "react-router-dom";
import { courseCategories } from "../data/courses";
import "./Courses.css";

function Courses() {
  return (
    <main className="courses-page">
      <section className="courses-hero">
        <h1>Courses & Career Opportunities</h1>
        <p>
          Explore IT training, business skills and learning opportunities.
          Select a course to view details.
        </p>
      </section>

      {courseCategories.map((category) => (
        <section className="course-category" key={category.id}>
          <div className="course-heading">
            <div>
              <h2>
                {category.icon} {category.title}
              </h2>
              <p>{category.subtitle}</p>
            </div>

            <span className="course-mode">{category.mode}</span>
          </div>

          <div className="course-grid">
            {category.courses.map((course) => (
              <Link
                to={`/courses/${course.id}`}
                className="course-card"
                key={course.id}
              >
                <span className="course-icon">{course.icon}</span>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <span className="course-card-link">
                  View Details →
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}

export default Courses;