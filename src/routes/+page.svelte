<script lang="ts">
	import { browser } from "$app/environment";
	import { calculateGpa } from "$lib/calculation";
	import type { GradeEntry } from "$lib/types";
	import GpaDisplay from "./GpaDisplay.svelte";
	import GradeAdd from "./GradeAdd.svelte";
	import GradeListItem from "./GradeListItem.svelte";
	import MainPageHeader from "./MainPageHeader.svelte";

	const LOCAL_STORAGE_KEY_ITEMS = "mybca-gpa-calculator:items";

	let items: GradeEntry[] = $state(
		(browser
			? JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY_ITEMS) ?? "[]")
			: []) as GradeEntry[]
	);
	const gpa = $derived(calculateGpa(items));

	$effect(() => {
		if (browser) {
			localStorage.setItem(LOCAL_STORAGE_KEY_ITEMS, JSON.stringify(items));
		}
	});

	const addGrade = (gradeEntry: GradeEntry) => {
		items.push(gradeEntry);
	};
</script>

<svelte:head>
	<title>GPA Calculator • myBCA</title>
	<meta
		name="description"
		content="A GPA calculator for students of the Bergen County Academies. Input your grades and instantly get the most accurate GPA calculation."
	/>
</svelte:head>

<MainPageHeader />
<GpaDisplay {gpa} />

<GradeAdd onSubmit={addGrade} />

{#each items.toSorted((a, b) => a.courseName.localeCompare(b.courseName)) as item, i (item.id)}
	<GradeListItem
		grade={item}
		roundedTop={i === 0}
		roundedBottom={i === items.length - 1}
		onDelete={() => (items = items.filter((j) => j.id !== item.id))}
		onEditGrade={(newGrade) =>
			(items = items.map((j) => (j.id === item.id ? { ...j, grade: newGrade } : j)))}
	/>
{:else}
	<p class="text-sm text-center text-slate-600 dark:text-slate-400">
		Enter a grade to get started.
	</p>
{/each}
