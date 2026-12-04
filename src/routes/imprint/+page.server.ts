import { redirect } from '@sveltejs/kit';

// kit 3 refuses to prerender a redirect response, so this route stays a runtime one.
export const prerender = false;

export const load = () => {
	redirect(308, 'https://koalastuff.net/legal');
};
