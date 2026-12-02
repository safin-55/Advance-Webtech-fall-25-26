import Link from "next/link";

export default function CourseNotFound() {
  return (
    <section className="card not-found">
      <h1>404 — Course not found</h1>
      <p>No course matches that code in the offered courses list.</p>
      <Link href="/registration/courses">← Back to courses</Link>
    </section>
  );
}
