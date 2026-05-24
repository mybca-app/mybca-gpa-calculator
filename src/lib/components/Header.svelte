<script lang="ts">
	import { resolve } from "$app/paths";
	import logo from "$lib/assets/logo/MyBCA_Emblem_Standard_Vector.svg";
</script>

<header
	class="mt-10 mb-5 flex w-full flex-col items-center justify-center py-3 text-center md:mt-20"
>
	<a href={resolve("/")}>
		<img src={logo} alt="myBCA logo" class="w-20" />
	</a>
</header>
