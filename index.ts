import { Temporal } from "@js-temporal/polyfill";
import { Student, isStudent } from "./models/student.model";
import { parseStudent } from "./models/student.model";
import {Assesment,calculateGrade} from "./models/Assesments.model";
import { EnrollmentStatus, describeEnrollment } from "./models/enrollment.model";
import { CourseStatus, describeCourseStatus } from "./models/course.model";

// Example usage of the Student interface and type guard
const student: Student = {
id: "STU-001",
name: "Hana Tadesse",
enrollmentDate: Temporal.Now.instant(),
};

// Accessing properties safely with optional chaining and nullish coalescing
student.id = "STU-999"; 
console.log(student.gpa?.toFixed(2)); 
console.log(student.gpa?.toFixed(2) ?? "Not yet graded");



// Example of a function that processes student data without type safety
//  function processStudent(data: any) {
//  console.log(`GPA: ${data.gpa.toFixed(2)}`); // Crashes if gpa is missing or not a number 
//  }


// Improved version with type guard and safe parsing
function processStudent(raw: unknown) { 
if (isStudent(raw)) {
const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
console.log(`Student ${raw.name} GPA: ${gpaDisplay}`); } else {
console.error("Invalid student data received"); }
}
//Step 3 Test It
processStudent({ id: "STU-001", name: "Hana", gpa: 3.7 }); // Prints: Student Hana GPA: 3.70

processStudent(42);
// Prints: Invalid student data received



console.log(parseStudent({ id: "STU-001", name: "Hana" })); // Prints a valid Student object

parseStudent({ id: "STU-042", name: "Test" });
console.log(parseStudent({ id: "STU-042", name: "Test" })); // Prints a valid Student object

parseStudent({ id: "42", name: "Invalid" }); 
// Throws: TypeError: Expected id to be a string, received number


// Example usage of the Assesment interface and calculateGrade function
const quiz: Assesment = {
id: "QZ-001",
kind: "quize",
title: "SQL Basics",
correctAnswer: 8,
totalQuestions: 10,
};

const lab: Assesment = {
id: "LB-001",
kind: "lab",
title: "RestApi project",
functionalityScore: 85,
codeQualityScore: 90,
};

console.log(`Quiz Grade: ${calculateGrade(quiz)}%`); // Prints: Quiz Grade: 80%
console.log(`Lab Grade: ${calculateGrade(lab)}%`); // Prints: Lab Grade: 87%

quiz.id = "QZ-999";

const pending: EnrollmentStatus = { status: "Pending",
requestedAt: Temporal.Now.instant(), 
studentId: "STU-001",
courseid: "CRS-101", };
console.log(describeEnrollment(pending));

const active: EnrollmentStatus = { status: "Active", startDAte: Temporal.Now.plainDateISO(), currentGrade: 85 };
console.log(describeEnrollment(active));

const course: CourseStatus = { status: "Active", enrolledCount: 30, startDate: Temporal.Now.plainDateISO() };
console.log(describeCourseStatus(course));

const webDev: CourseStatus = {
status: "Active",
enrolledCount: 28,
startDate: Temporal.PlainDate.from("2026-09-01"),
};
console.log(describeCourseStatus(webDev));