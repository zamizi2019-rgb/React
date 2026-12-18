import './App.css';
import ProductCard from './components/ProductCard';
import Shelf from './components/Shelf';
import Airpods from './assets/Airpods.jpg';
import wired from './assets/Wired.jpg';
import mic from './assets/microphone.jpg';

type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  image?: string;
};

const products: Product[] = [
  { id: 1, name: 'Беспроводные наушники', price: 244.8, stock: 11, image: Airpods },
  { id: 2, name: 'Проводные наушники', price: 34.8, stock: 13, image: wired },
  { id: 3, name: 'Микрофон', price: 66.8, stock: 3, image: mic }
];

function App() {
  const available = products.filter((p) => p.stock > 0);
  const unavailable = products.filter((p) => p.stock === 0);

  return (
    <>
      <Shelf title="В наличии" isEmpty={available.length === 0}>
        {available.map((p) => (
          <ProductCard key={p.id} name={p.name} price={p.price} stock={p.stock} image={p.image} />
        ))}
      </Shelf>

      <Shelf title="Нет в наличии" isEmpty={unavailable.length === 0}>
        {unavailable.map((p) => (
          <ProductCard key={p.id} name={p.name} price={p.price} stock={p.stock} image={p.image} />
        ))}
      </Shelf>
    </>
  );
}

export default App;