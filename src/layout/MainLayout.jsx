import NavBar from "../components/shared/Navbar/NavBar";
import { Outlet } from "react-router";
import Footer from "../components/shared/Footer/Footer";
import TimelineProvider from "../context/TimelineContext";
function MainLayout() {
  return (
    <TimelineProvider>
      <NavBar />
      <Outlet />
      <Footer />
    </TimelineProvider>
  );
}

export default MainLayout;
