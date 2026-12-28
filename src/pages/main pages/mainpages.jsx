import Footer from "../../components/footer/footer";
import Navbar from "../../components/Navbar/navbar";
import { Outlet } from "react-router-dom";
const MainPages = () => {
  return (
    <>
      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>
    </>
  );
};

export default MainPages;
