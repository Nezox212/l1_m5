import { Link, useLoaderData, useNavigate, useSearchParams } from "react-router-dom";

const Home = () => {
    const { data, info, page } = useLoaderData();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const goToPage = (newPage) => {
        navigate(`/?page=${newPage}`);
    };

    return (
        <>
            <h1>Episode LIST</h1>

            <ul className="character-list">
                {data.map((item) => (
                    <li key={item.id}>
                        <Link to={`/detail/${item.id}`}>
                            <h3>{item.name}</h3>
                            <p>
                                {item.episode} — {item.air_date}
                            </p>
                        </Link>
                    </li>
                ))}
            </ul>

            <div className="pagination">
                <button disabled={!info?.prev} onClick={() => goToPage(page - 1)}>
                    ← Назад
                </button>
                <span>
          Страница {page} из {info?.pages ?? "?"}
        </span>
                <button disabled={!info?.next} onClick={() => goToPage(page + 1)}>
                    Вперёд →
                </button>
            </div>
        </>
    );
};

export default Home;