import { courseSlug } from "@/lib/course-url";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SeatStatus } from "@/components/ui/seat-status";
import { initialCourses, student } from "../../data";

export default async function CourseDetail({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const course = initialCourses.find((c) => courseSlug(c.code) === code);
  if (!course) notFound();

  const missing = course.prereq.filter((p) => !student.completed.includes(p));
  const eligible = missing.length === 0;

  return (
    <section className="card detail">
      <p className="course-code">{course.code}</p>
      <h1>{course.name}</h1>

      <dl className="detail-dl">
        <dt>Credits</dt>
        <dd>{course.credits}</dd>

        <dt>Prerequisite</dt>
        <dd>{course.prereq.join(", ") || "None"}</dd>

        <dt>Seats</dt>
        <dd><SeatStatus enrolled={course.enrolled} /></dd>

        <dt>Eligibility</dt>
        <dd className={eligible ? "elig-ok" : "elig-no"}>
          {eligible
            ? "Eligible"
            : `Not eligible: missing ${missing.join(", ")}`}
        </dd>
      </dl>

      <Link href="/registration/courses">← Back to courses</Link>
    </section>
  );
}
