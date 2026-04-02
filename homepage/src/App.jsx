import React from "react";
import Header from "./components/Header";
import Credebility from "./components/Credebility.jsx";
import Footer from "./components/Footer.jsx";
import Community from "./components/Community.jsx";
import HeroSec from "./components/HeroSec.jsx";
import FeatureSec from "./components/FeatureSec.jsx";

function App() {
  return (
    <div>
      <Header />
      <HeroSec />
      <FeatureSec />
      <Credebility />
      <Community />
      <Footer />
    </div>
  );
}

export default App;
