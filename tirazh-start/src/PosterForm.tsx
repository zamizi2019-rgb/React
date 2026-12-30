import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { categories, covers, type Category, type NewPoster } from './types';
import { Back, Icon } from './Ui';

type Props = { onAdd: (poster: NewPoster) => void };

export function PosterForm({ onAdd }: Props) {
  // TODO 6. Добавьте состояние четырёх полей. Замените константу image на состояние.
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<Category>(categories[0]);
  const [image, setImage] = useState(covers[0]);

  // TODO 7. Ссылки на два поля, флаг отправки и проверки.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO 7. Ошибки и фокус или вызов onAdd.
  }

  return (
    <>
      <Back />
      <div className="split">
        <div className="stage"><img src={image} alt="Предпросмотр постера" /></div>
        <form noValidate onSubmit={handleSubmit}>
          <h1>Новый постер</h1>
          <label>Название
            <input placeholder="Например, Восход" />
            {/* При ошибке покажите <small role="alert">...</small> */}
          </label>
          <div className="fields">
            <label>Категория
              <select>
                {categories.map(item => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>Цена, ₼
              <input type="number" step="any" placeholder="35" />
            </label>
          </div>
          <fieldset>
            <legend>Иллюстрация</legend>
            <div className="covers">
              {covers.map((cover, index) => (
                <button key={cover} type="button" aria-pressed={image === cover}
                  aria-label={'Иллюстрация ' + (index + 1)}>
                  <img src={cover} alt="" />
                </button>
              ))}
            </div>
          </fieldset>
          <div className="actions">
            <button className="button" type="submit"><Icon name="plus" />Добавить постер</button>
            <Link to="/">Отмена</Link>
          </div>
        </form>
      </div>
    </>
  );
}
