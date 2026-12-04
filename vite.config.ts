import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		sveltekit({
			preprocess: vitePreprocess(),
			// kit 3 removed the implicit $lib alias; keep the existing imports working.
			alias: { $lib: 'src/lib' },
			adapter: adapter(),
			csrf: {
				// Ko-fi sends the webhook as a cross-site form POST without an Origin
				// header. JSON mutation routes retain their application-level CSRF guard.
				trustedOrigins: ['*']
			},
			prerender: {
				entries: ['*']
			}
		})
	],
	test: {
		include: ['src/**/*.{test,spec}.{js,ts}'],
		environment: 'node'
	}
});
