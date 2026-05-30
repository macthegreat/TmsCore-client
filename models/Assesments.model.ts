/// <reference types="node" />
export interface quize{
    id: string;
    kind:"quize";
    title: string;
    correctAnswer: number;
    totalQuestions: number;
}
// Example of a function that processes assessment data without type safety
export interface LabAssessment{
    readonly id: string;
    kind:"lab";
    title: string;
    functionalityScore: number;
    codeQualityScore: number;
    

}
export type Assesment = quize | LabAssessment;

export function calculateGrade(assessment: Assesment): number {
    switch (assessment.kind) {
        case "quize":
            return (assessment.correctAnswer / assessment.totalQuestions) * 100;
        case "lab":
            return Math.round(assessment.functionalityScore * 0.7 + assessment.codeQualityScore * 0.3);
       
    }

}
    