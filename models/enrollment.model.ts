import { Temporal } from "@js-temporal/polyfill";
// Reusing the Student interface and type guard from student.model.ts
export interface EnrollmentRecord 
{ readonly studentId: string; 
    readonly courseCode: string; 
    enrolledAt: Temporal.Instant;
}