import React, { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import CustomButton from "./CustomButton";
 

function Header() {
  const [open, setOpen] = useState(false);
  const nav_titles = ["Home", "Dishes", "Services", "About Us"];

 
  const NavLink = styled(Typography)(({ theme }) => ({
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    marginLeft: theme.spacing(4),
    "&:hover": {
      color: "#1e1e1e",
    },
  }));

  return (
    <>
      <Box
        sx={{
          backgroundColor: "#FFD700",  
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0.8rem 2rem",
        }}
      >
        {/* Logo */}
        <Typography
          variant="h6"
          sx={{ fontWeight: "bold", fontSize: "18px", cursor: "pointer" }}
        >
          TECHFLIX
        </Typography>
 
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
          }}
        >
          {nav_titles.map((item, index) => (
            <NavLink key={index}>{item}</NavLink>
          ))}
        </Box>
 
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            gap: 2,
          }}
        >
          <Typography sx={{ fontSize: "14px", fontWeight: "500" }}>
            Sign Up
          </Typography>
          <CustomButton
            backgroundcolor="#0A1D56"  
            color="#fff"
            buttonText="Register"
          />
        </Box>
 
        <IconButton
          sx={{ display: { xs: "block", md: "none" }, color: "#000" }}
          onClick={() => setOpen(true)}
        >
          <MenuIcon />
        </IconButton>
      </Box>
 
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box
          sx={{
            width: 250,
            backgroundColor: "#FFD700",
            height: "100%",
            padding: "1rem",
          }}
        >
          <Box
            sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
          >
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              TECHFLIX
            </Typography>
            <IconButton onClick={() => setOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          <List>
            {nav_titles.map((item, index) => (
              <ListItem button key={index} onClick={() => setOpen(false)}>
                <ListItemText primary={item} />
              </ListItem>
            ))}
          </List>

          <Box sx={{ mt: 2 }}>
            <Typography sx={{ fontSize: "14px", fontWeight: "500", mb: 1 }}>
              Sign Up
            </Typography>
            <CustomButton
              backgroundcolor="#0A1D56"
              color="#fff"
              buttonText="Register"
            />
          </Box>
        </Box>
      </Drawer>
    </>
  );
}

export default Header;

