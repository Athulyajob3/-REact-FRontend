import React from "react";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/system";

const FooterLink = styled("a")({
  fontSize: "16px",
  color: "#7A7A7E",
  textDecoration: "none",
  "&:hover": {
    color: "#000",
  },
});

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#f5f5f5",
        padding: "40px 80px",
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
      }}
    >
      {/* Column 1 */}
      <Box>
        <Typography
          sx={{
            fontSize: "20px",
            color: "#1C1C1D",
            fontWeight: "700",
            mb: 2,
          }}
        >
          Overview
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <FooterLink href="#">Location</FooterLink>
          <FooterLink href="#">Partnerships</FooterLink>
          <FooterLink href="#">Terms of use & Privacy Policies</FooterLink>
        </Box>
      </Box>

      {/* Column 2 */}
      <Box>
        <Typography
          sx={{
            fontSize: "20px",
            color: "#1C1C1D",
            fontWeight: "700",
            mb: 2,
          }}
        >
          Company
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <FooterLink href="#">About Us</FooterLink>
          <FooterLink href="#">Careers</FooterLink>
          <FooterLink href="#">Contact</FooterLink>
        </Box>
      </Box>

      {/* Column 3 */}
      <Box>
        <Typography
          sx={{
            fontSize: "20px",
            color: "#1C1C1D",
            fontWeight: "700",
            mb: 2,
          }}
        >
          Services
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <FooterLink href="#">Menu</FooterLink>
          <FooterLink href="#">Catering</FooterLink>
          <FooterLink href="#">Delivery</FooterLink>
        </Box>
      </Box>

      {/* Column 4 */}
      <Box>
        <Typography
          sx={{
            fontSize: "20px",
            color: "#1C1C1D",
            fontWeight: "700",
            mb: 2,
          }}
        >
          Support
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <FooterLink href="#">Help Center</FooterLink>
          <FooterLink href="#">FAQs</FooterLink>
          <FooterLink href="#">Report an Issue</FooterLink>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
