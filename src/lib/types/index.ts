export type Grade = "A" | "A-" | "B+" | "B" | "B-" | "C+" | "C" | "C-" | "D+" | "D" | "D-" | "F";

export const GradePoints: Record<Grade, number> = {
	["A"]: 4.0,
	["A-"]: 3.667,
	["B+"]: 3.333,
	["B"]: 3.0,
	["B-"]: 2.667,
	["C+"]: 2.333,
	["C"]: 2.0,
	["C-"]: 1.667,
	["D+"]: 1.333,
	["D"]: 1.0,
	["D-"]: 0.667,
	["F"]: 0.0
};

export interface GradeEntry {
	id: string;
	courseName: string;
	coursePeriodsPerWeek: 1 | 2 | 3 | 4 | 5;
	courseTrimesters: 1 | 2 | 3 | 1.5;
	grade: Grade;
}
