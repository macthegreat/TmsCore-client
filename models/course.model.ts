import { Temporal } from "@js-temporal/polyfill";
// Reusing the Student interface and type guard from student.model.ts
export interface Course { readonly id: string;
title: string;
capacity: number;
startDate?: Temporal.PlainDate;
}