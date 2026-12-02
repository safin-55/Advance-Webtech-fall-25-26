import Link from "next/link";
import type { Course } from "@/app/registration/data";
import { SeatStatus } from "@/components/ui/seat-status";
import { courseHref } from "@/lib/course-url";

type CourseTableProps = {
  courses: Course[];
  onTake?: (course: Course) => void;
};

export default function CourseTable({ courses, onTake }: CourseTableProps) {
  return (
    <div className="table-wrap">
      <table aria-label="Offered courses">
        <thead>
          <tr>
            <th>Code</th>
            <th>Course name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            {onTake && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.code}>
              <td>
                <Link className="code-link" href={courseHref(course.code)}>
                  {course.code}
                </Link>
              </td>
              <td>{course.name}</td>
              <td>{course.credits}</td>
              <td style={{ color: course.prereq.length ? "#111" : "#9ca3af" }}>
                {course.prereq.join(", ") || "None"}
              </td>
              <td><SeatStatus enrolled={course.enrolled} /></td>
              {onTake && (
                <td>
                  <button className="take" onClick={() => onTake(course)}>Take</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
