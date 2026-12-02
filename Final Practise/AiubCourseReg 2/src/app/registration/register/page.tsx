"use client";

import { useState } from "react";
import CourseTable from "@/components/course-table";
import RegisteredList from "@/components/registered-list";
import { initialCourses, MAX_CREDITS, MAX_SEATS, student, type Course } from "../data";

type Message = { kind: "success" | "error"; text: string };

export default function RegisterPage() {
  const [courses, setCourses] = useState(initialCourses);
  const [registeredCodes, setRegisteredCodes] = useState<string[]>([]);
  const [message, setMessage] = useState<Message | null>(null);

  const registered = courses.filter((c) => registeredCodes.includes(c.code));
  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function showError(text: string) {
    setMessage({ kind: "error", text });
  }

  function takeCourse(course: Course) {
    const { code, prereq, credits, enrolled } = course;

    // 1. Duplicate
    if (registeredCodes.includes(code)) {
      return showError(`You have already taken ${code}.`);
    }
    // 2. Prerequisite
    const missing = prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      return showError(`Cannot take ${code}. Prerequisite not completed: ${missing}.`);
    }
    // 3. Seat limit
    if (enrolled >= MAX_SEATS) {
      return showError(`${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`);
    }
    // 4. Credit limit
    if (totalCredits + credits > MAX_CREDITS) {
      return showError(`Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`);
    }

    setRegisteredCodes((prev) => [...prev, code]);
    setCourses((prev) =>
      prev.map((c) => c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)
    );
    setMessage({ kind: "success", text: `${code} registered successfully.` });
  }

  function dropCourse(code: string) {
    setRegisteredCodes((prev) => prev.filter((rc) => rc !== code));
    setCourses((prev) =>
      prev.map((c) => c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)
    );
    setMessage({ kind: "success", text: `${code} dropped successfully.` });
  }

  return (
    <>
      <h1>Register for courses</h1>
      <div className="reg-grid">
        <section>
          <h2>Offered courses</h2>
          <CourseTable courses={courses} onTake={takeCourse} />
        </section>
        <aside>
          <div className="feedback" role="status" aria-live="polite">
            {message ? (
              <p className={message.kind === "success" ? "msg-success" : "msg-error"}>
                {message.text}
              </p>
            ) : (
              <p className="msg-idle">Select a course to register.</p>
            )}
          </div>
          <RegisteredList courses={registered} totalCredits={totalCredits} onDrop={dropCourse} />
        </aside>
      </div>
    </>
  );
}
