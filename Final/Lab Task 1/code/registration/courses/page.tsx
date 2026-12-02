import CourseTable from "@/components/course-table";
import { initialCourses } from "../data";

export default function CoursesPage() {
  return (
    <>
      <h1>Offered courses</h1>
      <CourseTable courses={initialCourses} />
    </>
  );
}
