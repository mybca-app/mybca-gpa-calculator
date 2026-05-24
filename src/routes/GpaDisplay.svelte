<script lang="ts">
	let { gpa }: { gpa: number } = $props();

	function gpaToColorClass(gpa: number): string {
		if (gpa >= 3.333) {
			return "text-green-600 dark:text-green-500";
		} else if (gpa >= 2.333) {
			return "text-yellow-600 dark:text-yellow-500";
		} else if (gpa >= 0.667) {
			return "text-orange-600 dark:text-orange-500";
		} else {
			return "text-red-600 dark:text-red-500";
		}
	}
</script>

<section class="mt-4 mb-6 text-center">
	<p class="text-xl">
		Your GPA:
		<span class={`font-bold ${gpaToColorClass(gpa)}`}>{gpa.toFixed(3)}</span>
	</p>
	<p class="text-sm text-slate-600 dark:text-slate-400">
		BCA calculates GPA to the third decimal place.
	</p>
</section>
