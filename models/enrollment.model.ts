import { Temporal } from "@js-temporal/polyfill";
// Reusing the Student interface and type guard from student.model.ts
export interface EnrollmentRecord 
{ readonly studentId: string; 
    readonly courseCode: string; 
    enrolledAt: Temporal.Instant;
}

export type EnrollmentStatus = | {
    status:"Pending";
    requestedAt:Temporal.Instant;
    studentId:string;
    courseid:string;


}|
{status:"Approved";approvedBy:string;approvedAt:Temporal.Instant}|
{status:"Active";startDAte:Temporal.PlainDate;currentGrade?:number}|
{status:"Completed";finalGrade?:number;completedAt:Temporal.Instant}|
{status:"DROPPED";reason:string;dropedAt:Temporal.Instant};

// Example function to describe enrollment status
export function describeEnrollment(enrollment: EnrollmentStatus): string {
    switch (enrollment.status) {
        case "Pending":
            return `Awaiting approval since ${enrollment.requestedAt.toString()}`;
        case "Approved":
            return `Approved by ${enrollment.approvedBy} on ${enrollment.approvedAt.toString()}`;
        case "Active":
            return `Active since ${enrollment.startDAte.toString()}${enrollment.currentGrade !== undefined ? `, current grade: ${enrollment.currentGrade}` : ""}`;
        case "Completed":
            return `Completed on ${enrollment.completedAt.toString()}${enrollment.finalGrade !== undefined ? `, final grade: ${enrollment.finalGrade}` : ""}`;
        case "DROPPED":
            return `Dropped on ${enrollment.dropedAt.toString()}, reason: ${enrollment.reason}`;
    }
}
