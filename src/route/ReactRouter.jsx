import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainPage from "../Pages/MainPage";
import ViewProject from "../Pages/ViewProject";
import PagenotFound from "../Pages/PagenotFound";

function ReactRouter(){
    return(
        <BrowserRouter>
        <Routes>
            <Route path="*"  element={<PagenotFound/>}  />
            <Route path='/' element={<MainPage/>} />
            <Route path="/ViewProject" element={<ViewProject/>} />
        </Routes>
    </BrowserRouter>
    )
}

export default ReactRouter