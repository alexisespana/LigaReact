import { useEffect, useRef, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ExpandMore from '@mui/icons-material/ExpandMore';
import StarBorder from '@mui/icons-material/StarBorder';

export const MenuDesktop = ({ itemsMenu }) => {
  const [dropdown, setDropdown] = useState(false);

  let ref = useRef();
  //   console.log(ref);
  useEffect(() => {
    const handler = (event) => {
      if (dropdown && ref.current && !ref.current.contains(event.target)) {
        setDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      // Cleanup the event listener
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [dropdown]);
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box sx={{ display: { xs: "none", sm: "block" } }}>
      {itemsMenu.map((item, key) => (
        <>
          {item.url && item.submenu ? (
            <Button key={key} sx={{ color: "#fff" }}>
              <Typography
                // variant="h6"
                noWrap
                component="a"
                // href={item.url}
                sx={{
                  mr: 2,
                  display: { xs: "none", md: "flex" },
                  // fontFamily: "monospace",
                  // fontWeight: 700,
                  // letterSpacing: ".3rem",
                  // color: "inherit",
                  textDecoration: "none",
                }}
              >
                {item.title}   {open ? <ExpandLess /> : <ExpandMore />}
              </Typography>
            </Button>
          ) : (
            <Button key={key} sx={{ color: "#fff" }}>
            <Typography
              // variant="h6"
              noWrap
              component="a"
              href={item.url}
              sx={{
                mr: 2,
                display: { xs: "none", md: "flex" },
                // fontFamily: "monospace",
                // fontWeight: 700,
                // letterSpacing: ".3rem",
                // color: "inherit",
                textDecoration: "none",
              }}
            >
              {item.title}   
            </Typography>
          </Button>
          )}
        </>
      ))}
    </Box>
  );
};
