import Header from "./components/Header";
import Hero from "./components/Hero";
import WhyUs from "./components/WhyUs";
import Experience from "./components/Experience";


import Material from "./components/Material";
import Testimonials from "./components/Testimonials";
import Products from "./components/Products";

import Footer from "./components/Footer";
import './styles/header.css';

function App() {
  return (
    <>
      <Header />
      <Hero />
      <WhyUs />
      <Experience/>
      <Material/>
      <Testimonials/>
      
      
      <Products />
      
      <Footer />
    </>
  );
}

export default App;