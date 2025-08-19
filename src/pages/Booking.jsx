import React from "react";
import { Box, Container, Typography, Button, Link } from "@mui/material";
import { styled } from "@mui/system";

// MUI Icons
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import CreditCardIcon from "@mui/icons-material/CreditCard";

 const GuideContainer = styled(Container)(({ theme }) => ({
  textAlign: "center",
  marginTop: theme.spacing(1), // reduced from 10
  marginBottom: theme.spacing(1),
}));



const GuidesBox = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  marginTop: theme.spacing(6),
  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    alignItems: "center",
    gap: theme.spacing(4),
  },
}));

const GuideCard = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  maxWidth: "200px",
}));

// Main Component
const Booking = () => {
  return (
    <GuideContainer>
      {/* Title */}
      <Typography
        variant="h5"
        fontWeight="bold"
        color="primary"
        gutterBottom
      >
        How to Book?
      </Typography>
      <Typography variant="body2" color="textSecondary">
        Everything you need to know when you book for advance slot
      </Typography>

      {/* Cards */}
      <GuidesBox>
        <GuideCard>
          <ShoppingCartIcon sx={{ fontSize: 50, color: "#333" }} />
          <Typography fontWeight="bold" mt={2}>
            Order Guides
          </Typography>
          <Link href="#" underline="hover" color="primary">
            How to order →
          </Link>
        </GuideCard>

        <GuideCard>
          <HomeWorkIcon sx={{ fontSize: 50, color: "#333" }} />
          <Typography fontWeight="bold" mt={2}>
            Booking Guides
          </Typography>
          <Link href="#" underline="hover" color="primary">
            How to Book →
          </Link>
        </GuideCard>

        <GuideCard>
          <CreditCardIcon sx={{ fontSize: 50, color: "#333" }} />
          <Typography fontWeight="bold" mt={2}>
            Payment Guides
          </Typography>
          <Link href="#" underline="hover" color="primary">
            Payment Method →
          </Link>
        </GuideCard>
      </GuidesBox>

      {/* Button */}
      <Box mt={5}>
        <Button variant="contained" color="primary">
          SEE FULL GUIDES
        </Button>
      </Box>
    </GuideContainer>
  );
};

export default Booking;
