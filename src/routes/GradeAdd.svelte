<script lang="ts">
	import type { Grade, GradeEntry } from "$lib/types";

	let courseName: string = $state("");
	let courseTrimesters: "1" | "2" | "3" | "1.5" | "" = $state("");
	let coursePeriodsPerWeek: "1" | "2" | "3" | "4" | "5" | "" = $state("");
	let grade: Grade | "" = $state("");

	const { onSubmit }: { onSubmit: (grade: GradeEntry) => void } = $props();
</script>

<section class="mb-6 rounded-lg border border-mybca-bg-200-light p-3 dark:border-mybca-bg-200-dark">
	<h2 class="mb-3 text-lg font-bold">Add a grade</h2>
	<form
		onsubmit={(e) => {
			e.preventDefault();

			const gradeEntry = {
				id: crypto.randomUUID(),
				courseName: courseName,
				courseTrimesters: parseFloat(courseTrimesters) as 1 | 2 | 3 | 1.5,
				coursePeriodsPerWeek: parseInt(coursePeriodsPerWeek) as 1 | 2 | 3 | 4 | 5,
				grade: grade as Grade
			};

			onSubmit(gradeEntry);

			courseName = "";
			courseTrimesters = "";
			coursePeriodsPerWeek = "";
			grade = "";
		}}
	>
		<div class="flex flex-wrap gap-2">
			<div>
				<label class="mb-2 block text-sm" for="form-add-grade-input-course-name">Course name</label>
				<input
					type="text"
					class="rounded border-mybca-bg-200-light bg-mybca-bg-100-light dark:border-mybca-bg-200-dark dark:bg-mybca-bg-100-dark"
					id="form-add-grade-input-course-name"
					name="courseName"
					placeholder="AP Calculus BC"
					bind:value={courseName}
					required
				/>
			</div>
			<div>
				<label class="mb-2 block text-sm" for="form-add-grade-input-course-trimesters"
					>Trimesters</label
				>
				<select
					name="courseTrimesters"
					id="form-add-grade-input-course-trimesters"
					class="rounded border-mybca-bg-200-light bg-mybca-bg-100-light dark:border-mybca-bg-200-dark dark:bg-mybca-bg-100-dark"
					bind:value={courseTrimesters}
					required
				>
					<option value="1">1 trimester</option>
					<option value="1.5">1 semester</option>
					<option value="2">2 trimesters</option>
					<option value="3">Full year</option>
				</select>
			</div>
			<div>
				<label class="mb-2 block text-sm" for="form-add-grade-input-course-periods-per-week"
					>Periods/week</label
				>
				<select
					name="coursePeriodsPerWeek"
					id="form-add-grade-input-course-periods-per-week"
					class="rounded border-mybca-bg-200-light bg-mybca-bg-100-light dark:border-mybca-bg-200-dark dark:bg-mybca-bg-100-dark"
					bind:value={coursePeriodsPerWeek}
					required
				>
					<option value="1">1</option>
					<option value="2">2</option>
					<option value="3">3</option>
					<option value="4">4</option>
					<option value="5">5</option>
				</select>
			</div>
			<div>
				<label class="mb-2 block text-sm" for="form-add-grade-input-grade">Letter grade</label>
				<select
					name="grade"
					id="form-add-grade-input-grade"
					class="rounded border-mybca-bg-200-light bg-mybca-bg-100-light dark:border-mybca-bg-200-dark dark:bg-mybca-bg-100-dark"
					bind:value={grade}
					required
				>
					<option value="A">A</option>
					<option value="A-">A-</option>
					<option value="B+">B+</option>
					<option value="B">B</option>
					<option value="B-">B-</option>
					<option value="C+">C+</option>
					<option value="C">C</option>
					<option value="C-">C-</option>
					<option value="D+">D+</option>
					<option value="D">D</option>
					<option value="D-">D-</option>
					<option value="F">F</option>
				</select>
			</div>
		</div>
		<div class="mt-3">
			<button
				type="submit"
				class="cursor-pointer rounded bg-mybca-accent px-5 py-2 text-mybca-bg-50-dark transition hover:bg-mybca-accent-muted"
				>Add</button
			>
		</div>
	</form>
</section>
