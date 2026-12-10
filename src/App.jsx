
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Detail from "./pages/Detail.jsx";
import "./App.css"
const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="about" element={<About />} />
                    <Route path="detail/:id" element={<Detail />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};

export default App;