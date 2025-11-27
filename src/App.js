import React from "react";
import Header from "./components/Header";
import Content from "./components/Content";
import Image from "./components/Image";
import GoodsGallery from "./components/GoodsGallery";
import './style.css';

function App() {
  return (
    <div className="container">
      <Header />
      <Content />
      <Image />

      <h2 className="gallery-title">Галерея товарів</h2>
      <GoodsGallery />
    </div>
  );
}

export default App;
