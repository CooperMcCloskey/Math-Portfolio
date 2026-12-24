<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import "ui/styling/defaultTheme.css";
	import "ui/styling/globalStyles.css";
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
