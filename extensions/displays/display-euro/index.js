import DisplayComponent from './display.vue';

export default {
	id: 'display-euro',
	name: 'Euro',
	icon: 'euro',
	description: 'Display euro values formatted',
	component: DisplayComponent,
	options: null,
	types: ['number', 'float', 'integer', 'bigInteger', 'decimal']
};
