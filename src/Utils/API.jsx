export const API = async (url, body = null) => {
	try {
		const start_at = Date.now();
		let response = await (await fetch(`${import.meta.env.VITE_API_URL}/api${url}${import.meta.env.VITE_ENDPOINT_PREFIX}`, {
			method : 'post',
			body : body ? JSON.stringify(body) : null
		})).json();
		const end_at = Date.now();
		return {
			response,
			rtt : end_at - start_at
		};
	} catch {
		return null;
	}
}