 import React from "react";
import { Box, Container, Typography } from "@mui/material";
import { styled } from "@mui/system";
import CustomButton from "../Components/CustomButton"; // ✅ Corrected path
import welcome from "../assets/welcome.png"; // ✅ Corrected path

// Flexbox wrapper
const CustomBox = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: theme.spacing(5),

  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    textAlign: "center",
  },
}));

// Title style
const Title = styled(Typography)(({ theme }) => ({
  fontSize: "48px",
  fontWeight: "bold",
  lineHeight: "1.2",
  color: "#fff",

  [theme.breakpoints.down("sm")]: {
    fontSize: "32px",
  },
}));

function Welcome() {
  return (
    <Box sx={{ backgroundColor: "#FED801", minHeight: "80vh" }}>
      <Container>
        <CustomBox>
          {/* LEFT SIDE - TEXT + BUTTON */}
          <Box sx={{ flex: "1" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "18px",
                color: "#fff",
                fontWeight: "500",
                mb: 2,   // ✅ Removed mt so no gap
              }}
            >
              Welcome to Techflix Restorent
            </Typography>

            <Title variant="h1">
              Discover a place <br /> where you'll <br /> love to Eat.
            </Title>

            <Typography
              variant="body2"
              sx={{
                fontSize: "18px",
                color: "#5A6473",
                my: 3,
                maxWidth: "90%",
              }}
            >
              Immerse yourself in the elegant ambiance as you savor each bite,
              accompanied by our extensive selection of hand-picked wines and
              carefully curated cocktails.
            </Typography>

            <CustomButton
              backgroundColor="#0F1B4C"
              color="#fff"
              buttonText="More About Us"
              welcomeBtn={true}
            />
          </Box>

          {/* RIGHT SIDE - IMAGE */}
          <Box sx={{ flex: "1.25", textAlign: "center" }}>
            <img
              src={welcome}
              alt="welcome"
              style={{
                maxWidth: "100%",
                marginBottom: "2rem",
              }}
            />
          </Box>
        </CustomBox>
      </Container>
    </Box>
  );
}

export default Welcome;
