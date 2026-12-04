import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		mdsvex({
			extensions: ['.md', '.svx']
		}),
		sveltekit({
			adapter: adapter({
				fallback: 'index.html'
			}),
			extensions: ['.svelte', '.md', '.svx'],
			preprocess: [vitePreprocess()]
		})
	],
	server: {
		host: '0.0.0.0',
		port: 5000,
		strictPort: true,
		allowedHosts: true
	}
});
