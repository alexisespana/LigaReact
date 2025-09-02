import {
  AppBar,
  Container,
  CssBaseline,
  Toolbar,
  Typography,
} from "@mui/material";
import React from "react";
import { MenuMobile } from "./MenuMobile";
import { MenuDesktop } from "./MenuDesktop";
import { menuItemsData } from "./menuItemsData";

export const Header = () => {
  return (
    <AppBar position="static">
      <CssBaseline />
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="/"
            sx={{
              mr: 2,
              display: { xs: "none", md: "flex" },
              fontFamily: "monospace",
              fontWeight: 700,
              letterSpacing: ".3rem",
              color: "inherit",
              textDecoration: "none",
            }}
          >
            LOGO
          </Typography>

          {/* menu escritorio */}
          <MenuMobile itemsMenu={menuItemsData}></MenuMobile>
          {/* menu Movil */}
          <MenuDesktop itemsMenu={menuItemsData} ></MenuDesktop>
        </Toolbar>
      </Container>
    </AppBar>
  );
};
