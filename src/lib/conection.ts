const API_URL = import.meta.env.API_URL;

export const fetchFromAPI = async (tag: string) => {
    try {
        const response = await fetch(`${API_URL}/${tag}`);
        const data = await response.json();
        // Si tiene results, es una lista, si no, es un objeto individual
        return data.results || data;
    } catch (error) {
        console.error(error);
    }
};
