import React from 'react'
import NavBar from './components/NavBar'
import ProductCard from './components/ProductCard'

const App = () => {
  return (
    <>
      <NavBar name="React Props" year={2026} />
      <div className="container d-flex flex-wrap justify-content-center my-5 align-items-center gap-5 bg-light p-5 border rounded border-primary-subtle">
        <ProductCard name="Laptop" description="Lenovo" price={2000}>
          <img
            src="https://p1-ofp.static.pub//fes/cms/2024/03/07/zpuzenaiwgirevtfhwakefypg46ff5766229.jpg"
            alt="product"
          />
        </ProductCard>
        <ProductCard name="Headset" description="Inkax" price={500}>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFRF0EZtNmlXMUagdxgWyxlSGuvwlTFQmm7g&s"
            alt="product"
          />
        </ProductCard>
        <ProductCard name="Keyboard" description="hp" price={200}>
          <img
            src="https://www.graiet.tn/media/catalog/product/cache/fb4fbd9d41acbe50a1e96292a8b8604b/0/2/0208014_hp_clavier_sans_fil_hp_k2500_noir_--.jpg"
            alt="product"
          />
        </ProductCard>
      </div>
    </>
  );
}

export default App