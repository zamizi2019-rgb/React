import { useEffect, useRef, useState } from 'react';
import ShoppingItem from './components/ShoppingItem';
import type { ShoppingItem as ShoppingItemType } from './types';
import './App.css';

function App() {
  const [items, setItems] = useState<ShoppingItemType[]>(() => {
    const savedItems = localStorage.getItem('shoppingItems');

    return savedItems ? JSON.parse(savedItems) : [];
  });

  const [newItem, setNewItem] = useState('');
  const [category, setCategory] = useState('Продукты');
  const [important, setImportant] = useState(false);
  const [error, setError] = useState('');

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    localStorage.setItem('shoppingItems', JSON.stringify(items));
  }, [items]);

  function addItem(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (newItem.trim() === '') {
      setError('Введите название товара.');
      inputRef.current?.focus();
      return;
    }

    const item: ShoppingItemType = {
      id: Date.now(),
      name: newItem.trim(),
      category: category,
      important: important,
      completed: false
    };

    setItems(previousItems => [...previousItems, item]);
    setNewItem('');
    setImportant(false);
    setError('');
    inputRef.current?.focus();
  }

  function toggleItem(id: number) {
    setItems(previousItems =>
      previousItems.map(item => {
        if (item.id === id) {
          return { ...item, completed: !item.completed };
        }

        return item;
      })
    );
  }

  function deleteItem(id: number) {
    setItems(previousItems =>
      previousItems.filter(item => item.id !== id)
    );
  }

  const remainingItems = items.filter(item => !item.completed).length;

  return (
    <main className="app">
      <header className="header">
        <p className="header__label">МОЙ СПИСОК</p>
        <h1>Список покупок</h1>
        <p className="header__description">
          Добавляй товары, отмечай купленные и ничего не забывай.
        </p>
      </header>

      <form className="task-form" onSubmit={addItem}>
        <label className="field-label" htmlFor="new-item">
          Что нужно купить?
        </label>
        <div className="task-form__row">
          <input
            ref={inputRef}
            id="new-item"
            className="task-form__input"
            type="text"
            placeholder="Например, молоко"
            value={newItem}
            onChange={event => {
              setNewItem(event.target.value);
              setError('');
            }}
          />

          <button className="task-form__button" type="submit">
            Добавить
          </button>
        </div>
        {error && <p className="form-error">{error}</p>}

        <div className="form-options">
          <label className="option">
            <span>Категория</span>
            <select
              className="category-select"
              value={category}
              onChange={event => setCategory(event.target.value)}
            >
              <option value="Продукты">Продукты</option>
              <option value="Напитки">Напитки</option>
              <option value="Для дома">Для дома</option>
              <option value="Другое">Другое</option>
            </select>
          </label>

          <label className="important-option">
            <input
              type="checkbox"
              checked={important}
              onChange={event => setImportant(event.target.checked)}
            />
            Важная покупка
          </label>
        </div>
      </form>

      <section className="shopping-list">
        <div className="list-heading">
          <h2>Мои товары</h2>
          <div className="list-info">
            <span>Всего: {items.length}</span>
            <span>Осталось: {remainingItems}</span>
          </div>
        </div>

        {items.length === 0 ? (
          <p className="empty">Список пока пуст. Добавь первый товар!</p>
        ) : (
          <ul className="task-list">
            {items.map(item => (
              <ShoppingItem
                key={item.id}
                item={item}
                onToggle={toggleItem}
                onDelete={deleteItem}
              />
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;
