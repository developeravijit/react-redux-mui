import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { navLink } from "../helper/helper";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <Box>
      <AppBar>
        <Toolbar>
          <Typography sx={{ color: "white" }}>React Redux App</Typography>
          <Box
            sx={{
              flexGrow: 1,
              display: "flex",
              justifyContent: "center",
              gap: 2,
            }}
          >
            {navLink.map(({ id, path, name }) => (
              <Button
                key={id}
                component={NavLink}
                to={path}
                sx={{
                  color: "white",
                  "&.active": { color: "yellow" },
                }}
              >
                {name}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;
