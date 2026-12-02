import { MAX_CREDITS, type Course } from "@/app/registration/data";

type RegisteredListProps = {
  courses: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

export default function RegisteredList({ courses, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <section className="reg-panel">
      <h2>Registered courses</h2>
      <div className="credit-bar">
        Total credits: {totalCredits} / {MAX_CREDITS}
      </div>
      {courses.length === 0 ? (
        <p className="empty-note">No courses registered yet.</p>
      ) : (
        <ul className="reg-list">
          {courses.map((course) => (
            <li key={course.code}>
              <div className="course-info">
                <strong>{course.code}</strong>
                <small>{course.name} · {course.credits} cr</small>
              </div>
              <button className="btn-drop" onClick={() => onDrop(course.code)}>Drop</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
