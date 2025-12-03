import BottomNavBar from "./BottomNavBar";
import NavBar from "./NavBar";
import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";

function AppLayout() {
  return (
    <>
      <NavBar />
      <div
        style={{
          marginBottom: "56px",
          marginTop: "70px",
          zIndex: "0",
          textAlign: "center",
        }}
      >
        <Outlet />
      </div>
      <BottomNavBar />
    </>
  );
}
export default AppLayout;
