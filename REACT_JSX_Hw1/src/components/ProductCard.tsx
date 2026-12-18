type ProductCardProps = {
  name: string;
  price: number;
  stock: number;
  image?: string;
};

function ProductCard({ name, price, stock, image }: ProductCardProps) {
  return (
    <div className="card">
      {image && <img src={image} alt={name} width={150} />}
      <h3>{name}</h3>
      <p>{price.toFixed(2)} ₼</p>
      {stock > 0 ? <p>В наличии: {stock} шт.</p> : <p>Нет в наличии</p>}
    </div>
  );
}

export default ProductCard;