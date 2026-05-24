import { GradePoints, type GradeEntry } from "$lib/types";

export function calculateCreditsEarned(gradeEntry: GradeEntry): number {
	return 0.5 * gradeEntry.coursePeriodsPerWeek * gradeEntry.courseTrimesters;
}

export function calculateWeightedGrade(gradeEntry: GradeEntry): number {
	return calculateCreditsEarned(gradeEntry) * GradePoints[gradeEntry.grade];
}

export function calculateGpa(gradeEntries: GradeEntry[]): number {
	if (gradeEntries.length === 0) {
		return 0;
	}

	const totalCredits = gradeEntries.map(calculateCreditsEarned).reduce((a, b) => a + b);
	const totalWeightedGrades = gradeEntries.map(calculateWeightedGrade).reduce((a, b) => a + b);

	return totalWeightedGrades / totalCredits;
}
