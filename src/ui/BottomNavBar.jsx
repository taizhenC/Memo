import Box from "@mui/material/Box";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import HomeFilledIcon from "@mui/icons-material/HomeFilled";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function BottomNavBar() {
  const [value, setValue] = useState(0);
  const location = useLocation();

  const navigate = useNavigate();

  useEffect(() => {
    const { pathname } = location;

    if (pathname === "/") {
      setValue(0);
      return;
    }

    if (pathname === "/add") {
      setValue(1);
      return;
    }

    if (pathname === "/search") {
      setValue(2);
      return;
    }
  }, [location.pathname]);

  return (
    <Box style={{ position: "fixed", bottom: "0", width: "100%" }}>
      <BottomNavigation showLabels value={value}>
        <BottomNavigationAction
          label="Home"
          icon={<HomeFilledIcon />}
          onClick={() => navigate("/")}
        />
        <BottomNavigationAction
          label="Add"
          icon={<AddIcon />}
          onClick={() => navigate("/add")}
        />
        <BottomNavigationAction
          label="Search"
          icon={<SearchIcon />}
          onClick={() => navigate("/search")}
        />
      </BottomNavigation>
    </Box>
  );
}
