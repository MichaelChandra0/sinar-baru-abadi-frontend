import Footer from "../../component/footer/footer";
import Navbar from "../../component/Navbar/navbar"
import { Outlet } from "react-router-dom";
const MainPages = () => {
    return (
        <>
           <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </>
    )
}

export default MainPages