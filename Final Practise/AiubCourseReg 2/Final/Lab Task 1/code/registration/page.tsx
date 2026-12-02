import Link from "next/link";
import { MAX_CREDITS, MAX_SEATS, student } from "./data";

export default function HomePage() {
  return (
    <section className="card home">
      <h1>Welcome, {student.name}</h1>
      <p style={{ color: "#6b7280", marginBottom: "20px", fontSize: ".9rem" }}>
        Student ID: {student.id}
      </p>

      <h2>Registration rules</h2>
      <ol className="rules-list">
        <li><strong>No duplicates.</strong> Each course can only be taken once.</li>
        <li><strong>Prerequisites.</strong> Every listed prerequisite must be in your completed courses.</li>
        <li><strong>Seat limit.</strong> Each course holds a maximum of {MAX_SEATS} students.</li>
        <li><strong>Credit limit.</strong> You may register up to {MAX_CREDITS} credits per semester.</li>
      </ol>

      <div style={{ marginTop: "24px" }}>
        <Link className="btn btn-primary" href="/registration/register">
          Start registration →
        </Link>
      </div>
    </section>
  );
}
