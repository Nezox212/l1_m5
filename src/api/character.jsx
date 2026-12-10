const BASE_URL = "https://rickandmortyapi.com/api";

const episode = {
    getAll: (page = 1) => {
        return fetch(`${BASE_URL}/episode?page=${page}`).then((res) => {
            if (!res.ok) throw new Error("Ошибка загрузки эпизодов");
            return res.json();
        });
    },

    getById: (id) => {
        return fetch(`${BASE_URL}/episode/${id}`).then((res) => {
            if (!res.ok) throw new Error("Эпизод не найден");
            return res.json();
        });
    },
};

export default episode;