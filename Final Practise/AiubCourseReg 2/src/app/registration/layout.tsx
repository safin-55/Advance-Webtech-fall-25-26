import Link from "next/link";
import type { ReactNode } from "react";
import { student } from "./data";
import "./registration.css";

export default function RegistrationLayout({ children }: { children: ReactNode }) {
  return (
    <div className="portal">
      <header>
        <div className="bar">
          <strong>AIUB <span>/ Course Registration</span></strong>
          <nav aria-label="Registration">
            <Link href="/registration">Home</Link>
            <Link href="/registration/courses">Courses</Link>
            <Link href="/registration/register">Register</Link>
          </nav>
        </div>
      </header>

      <div className="student-strip" aria-label="Student information">
        <span><span className="label">Name: </span><strong>{student.name}</strong></span>
        <span><span className="label">ID: </span><strong>{student.id}</strong></span>
        <span><span className="label">Completed: </span><strong>{student.completed.join(", ")}</strong></span>
      </div>

      <main>{children}</main>
    </div>
  );
}
