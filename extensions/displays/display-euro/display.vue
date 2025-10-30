<template>
	<a>{{new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(value)}}</a>
</template>

<script>
export default {
	props: {
		value: Number
	}
};
</script>
