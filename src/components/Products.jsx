import "./Products.css";

function Products() {
  return (
    <section className="products">
      <h2>Best Selling Product</h2>

      <div className="categories">
        <button className="active">Chair</button>
        <button>Beds</button>
        <button>Sofa</button>
        <button>Lamp</button>
      </div>

      <div className="product-grid">
        <div className="product-card">
          <p className="type">Chair</p>
          <h3>Sakarias Armchair</h3>
          <p className="price">$392</p>
        </div>

        <div className="product-card">
          <p className="type">Chair</p>
          <h3>Baltsar Chair</h3>
          <p className="price">$299</p>
        </div>

        <div className="product-card">
          <p className="type">Chair</p>
          <h3>Anjay Chair</h3>
          <p className="price">$519</p>
        </div>

        <div className="product-card">
          <p className="type">Chair</p>
          <h3>Nyantuy Chair</h3>
          <p className="price">$921</p>
        </div>
      </div>
    </section>
  );
}

export default Products;