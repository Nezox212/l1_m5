import { Link, useLoaderData } from "react-router-dom";

const Detail = () => {
    const { data } = useLoaderData();

    return (
        <div>
            <Link to="/" className="back-link">← Назад к списку</Link>

            <div className="detail">
                <div className="detail-info">
                    <h1>{data.name}</h1>
                    <p><strong>Код эпизода:</strong> {data.episode}</p>
                    <p><strong>Дата выхода:</strong> {data.air_date}</p>
                    <p><strong>Персонажей:</strong> {data.characters.length}</p>
                    <p><strong>Создан:</strong> {new Date(data.created).toLocaleDateString()}</p>
                </div>
            </div>
        </div>
    );
};

export default Detail;