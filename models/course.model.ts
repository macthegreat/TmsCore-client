import { Temporal } from "@js-temporal/polyfill";
// Reusing the Student interface and type guard from student.model.ts
export interface Course { readonly id: string;
title: string;
capacity: number;
startDate?: Temporal.PlainDate;
}

export type CourseStatus = | {status:"Draft";createdby:string; scheduledAt: Temporal.Instant}|
{status:"published"; publishedAt: Temporal.Instant; syllabus: string}|
{status:"Active";enrolledCount: number; startDate: Temporal.PlainDate}|
{status:"Archived";FinalEnrollmentCount:number; archivedAt: Temporal.Instant}|
{status:"Cancelled";reason:string; cancelledAt: Temporal.Instant; };

export function describeCourseStatus(status: CourseStatus): string {
switch (status.status) {
case "Draft":
return `Course is in draft stage, scheduled for ${status.scheduledAt.toString()}`;
case "published":
return `Course published on ${status.publishedAt.toString()}`;
case "Active":
return `Course active since ${status.startDate.toString()} with ${status.enrolledCount} students enrolled`;
case "Archived":
return `Course archived on ${status.archivedAt.toString()}`;
case "Cancelled":
return `Course cancelled on ${status.cancelledAt.toString()}, reason: ${status.reason}`;
}
}

