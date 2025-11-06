export default function App() {
  return (
    <div className="page page--dark">
      <article className="card-dark">
        <div className="badge">
          <span>Новинка</span><span className="fire">🔥</span>
        </div>

        <div className="img">
          <img src="https://img.jabko.ua/image/cache/catalog/products/2025/09/101332/CosmicOrange-1397x1397.png.webp" alt="iPhone 17 Pro Max" />
        </div>

        <div className="dots">
          <span className="dot active"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>

        <div className="stars">
          ★★★★★ <span className="count">(0)</span>
        </div>

        <div className="swatches">
          <span className="swatch c1"></span>
          <span className="swatch c2"></span>
          <span className="swatch c3"></span>
        </div>

        <h2 className="title">
          Apple iPhone 17 Pro Max
          <br />256GB (Cosmic Orange)
        </h2>

        <button className="cta">Предзаказ</button>
      </article>
    </div>
  );
}
