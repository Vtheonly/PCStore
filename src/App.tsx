import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Features from './components/Features/Features';
import Categories from './components/Categories/Categories';
import Products from './components/Products/Products';
import HotDeal from './components/HotDeal/HotDeal';
import Testimonials from './components/Testimonials/Testimonials';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Features />
        <Categories />
        <Products />
        <HotDeal />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;