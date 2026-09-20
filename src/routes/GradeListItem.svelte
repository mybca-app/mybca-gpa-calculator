<script lang="ts">
	import { type Grade, GradePoints, type GradeEntry } from "$lib/types";

	let {
		grade,
		roundedTop,
		roundedBottom,
		onDelete,
		onEditGrade
	}: {
		grade: GradeEntry;
		roundedTop: boolean;
		roundedBottom: boolean;
		onDelete: () => void;
		onEditGrade: (grade: Grade) => void;
	} = $props();

	let isEditMode = $state(false);
	let newGrade: Grade | "" = $state("");

	function gradeToColorClass(g: Grade): string {
		switch (g) {
			case "A":
			case "A-":
			case "B+":
				return "text-green-600 dark:text-green-500";
			case "B":
			case "B-":
			case "C+":
				return "text-yellow-600 dark:text-yellow-500";
			case "C":
			case "C-":
			case "D+":
			case "D":
			case "D-":
				return "text-orange-600 dark:text-orange-500";
			case "F":
				return "text-red-600 dark:text-red-500";
		}
	}
</script>

<div
	class={`flex items-center justify-between bg-mybca-bg-100-light p-3 transition hover:bg-mybca-bg-200-light dark:bg-mybca-bg-100-dark dark:hover:bg-mybca-bg-200-dark ${roundedTop ? "rounded-t-lg" : ""} ${roundedBottom ? "rounded-b-lg" : ""} ${!roundedBottom ? "border-b-2 border-dotted border-b-mybca-bg-200-light dark:border-b-mybca-bg-200-dark" : ""}`}
>
	<div>
		<h2 class="text-lg font-bold">
			{grade.courseName}
		</h2>
		<p class="text-sm">
			{grade.coursePeriodsPerWeek} periods/week • {grade.courseTrimesters === 3
				? "Full year"
				: grade.courseTrimesters === 2
					? "Two trimesters"
					: grade.courseTrimesters === 1.5
						? "One semester"
						: "One trimester"}
		</p>
	</div>
	<div class="text-end">
		<div class="flex items-center">
			<div class="mr-4">
				{#if isEditMode}
					<select
						name="grade"
						id="form-add-grade-input-grade"
						class="rounded border-mybca-bg-200-light bg-mybca-bg-100-light dark:border-mybca-bg-200-dark dark:bg-mybca-bg-100-dark"
						bind:value={newGrade}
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
				{:else}
					<p class={`text-xl font-bold ${gradeToColorClass(grade.grade)}`}>
						{grade.grade}
					</p>
					<p class="text-sm">
						{GradePoints[grade.grade].toFixed(3)}
					</p>
				{/if}
			</div>
			{#if isEditMode}
				<button
					class="mr-2 cursor-pointer rounded-full bg-green-500 p-2 text-white"
					aria-label="Save"
					onclick={() => {
						isEditMode = false;
						onEditGrade(newGrade as Grade);
					}}
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
						stroke-width="1.5"
						stroke="currentColor"
						class="size-4"
					>
						<path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
					</svg>
				</button>
			{:else}
				<button
					class="mr-2 cursor-pointer rounded-full bg-mybca-accent p-2 text-mybca-bg-100-dark"
					aria-label="Edit"
					onclick={() => {
						newGrade = grade.grade;
						isEditMode = true;
					}}
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
						stroke-width="1.5"
						stroke="currentColor"
						class="size-4"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
						/>
					</svg>
				</button>
			{/if}

			<button
				class="cursor-pointer rounded-full bg-red-500 p-2 text-white hover:bg-red-600"
				aria-label="Delete"
				onclick={onDelete}
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="1.5"
					stroke="currentColor"
					class="size-4"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
					/>
				</svg>
			</button>
		</div>
	</div>
</div>
