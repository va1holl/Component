export default function App() {
  return (
    <div className="page page--light">
      <article className="card-light">
        <div className="card-light__scale">⚖</div>

        <div className="card-light__img">
          <img src="https://yellow.ua/media/catalog/product/cache/9/image/600x600/9df78eab33525d08d6e5fb8d27136e95/5/9/594364394_3.jpg" alt="iPhone 17 Cosmic Orange" />
        </div>

        <h2 className="card-light__title">
          Apple iPhone 17 Pro Max
          <br />2TB (Cosmic Orange)
        </h2>

        <div className="card-light__price">
          <span className="num">123&nbsp;999</span>&nbsp;<span className="cur">грн</span>
        </div>

        <button className="card-light__btn" type="button">Замовлення</button>

        <div className="card-light__footer">
          <span className="stock no">Немає в наявності</span>
          <span className="code">
            <span className="muted">код:</span>&nbsp;000086212
          </span>
        </div>
      </article>
    </div>
  );
}
