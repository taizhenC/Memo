import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";

export default function NavBar() {
  return (
    <Box
      sx={{ flexGrow: 1 }}
      style={{ position: "fixed", width: "100%", top: "0%", zIndex: "1" }}
    >
      <AppBar position="static">
        <Toolbar>
          <Typography
            align="center"
            variant="h6"
            component="div"
            sx={{ flexGrow: 1 }}
          >
            Tai Memos
          </Typography>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
