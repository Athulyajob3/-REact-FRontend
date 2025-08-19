import React from "react";
import Header from "./Components/Header";
import Welcome from "./pages/Welcome";
import Footer from "./Components/Footer"; 
import Partner from "./pages/Partner";
import Booking from "./pages/Booking";
import Dishes from "./pages/Dishes";
import CustomCard from "./Components/CustomCard";
import Ambience from "./pages/Ambience";
import Delivery from "./pages/Delivery";
 
function App() {
  return (
    <div>
      <Header />
      <Welcome/>
      <Partner/>
      <Dishes/>
    
      <Ambience/>
      <Booking/>
      <Delivery/>
      <Footer/>
       
    </div>
  );
}

export default App;

