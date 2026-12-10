import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createHashRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Detail from "./pages/Detail.jsx";
import episode from "./api/character.jsx";

const router = createHashRouter([
    {
        path: "/",
        Component: Layout,
        children: [
            {
                index: true,
                Component: Home,
                loader: async ({ request }) => {
                    const url = new URL(request.url);
                    const page = Number(url.searchParams.get("page")) || 1;
                    const res = await episode.getAll(page);
                    return { data: res.results, info: res.info, page };
                },
            },
            { path: "about", Component: About },
            {
                path: "detail/:id",
                Component: Detail,
                loader: async ({ params }) => {
                    const res = await episode.getById(params.id);

                    if (!res || res.error) {
                        throw new Error("Эпизод не найден");
                    }

                    return { data: res };
                },
            },
        ],
    },
]);

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>
);