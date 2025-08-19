 import { Box, Container, Typography } from "@mui/material";
import { styled } from "@mui/system";
import React from "react";
import logoImg from "../assets/logo.png";
import starImg from "../assets/Star.png";
import logosImg from "../assets/logos.png";

const CustomContainer = styled(Container)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  marginBottom: 0,  // no bottom margin
  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
  },
}));

const CustomBox = styled(Box)(({ theme }) => ({
  marginBottom: 0,
  [theme.breakpoints.down("md")]: {
    marginBottom: theme.spacing(2),
  },
}));

const Partner = () => {
  return (
    <Box sx={{ mt: 10, mb: 0, pt: 0, pb: 0 }}>  {/* no bottom margin/padding */}
      <CustomContainer>
        <CustomBox>
          <img src={logoImg} alt="logo" style={{ maxWidth: "100%" }} />
          <Typography
            variant="body2"
            sx={{
              color: "#7D8589",
              fontSize: "16px",
              fontWeight: "bold",
              mt: 2,
              mb: 0,  // reduce bottom margin
            }}
          >
            More than 45,000 trust <span style={{ color: "#000" }}>Techflix</span>
          </Typography>
        </CustomBox>

        <Box>
          <img src={starImg} alt="stars" style={{ maxWidth: "100%" }} />
          <Typography
            variant="body2"
            sx={{
              color: "#7D8589",
              fontSize: "16px",
              fontWeight: "bold",
              mt: 2,
              mb: 0,  // reduce bottom margin
            }}
          >
            5-Star Rating (2k+ Reviews)
          </Typography>
        </Box>
      </CustomContainer>

      <Container sx={{ display: "flex", flexDirection: "column", mb: 0, pt: 0 }}>
        <img src={logosImg} alt="logos" />
      </Container>
    </Box>
  );
};

export default Partner;
