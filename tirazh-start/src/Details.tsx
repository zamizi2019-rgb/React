import { useParams } from 'react-router';
import { Back, Icon, Missing } from './Ui';
import type { Poster } from './types';

type Props = {
  posters: Poster[];
  favorites: number[];
  toggleFavorite: (id: number) => void;
};

export function Details({ posters, favorites, toggleFavorite }: Props) {
  // TODO 5. Получите id через useParams. Замените [0] на find, проверьте тип id.
  const poster = useParams().id && posters.find(poster => poster.id == Number(useParams().id));
  if (!poster) return <Missing />;

  // TODO 5. Узнайте, выбран ли этот id, и подключите кнопку.
  const liked = favorites.includes(poster.id);
  
  return (
    <>
      <Back />
      <div className="split">
        <div className="stage"><img src={poster.image} alt={poster.title} /></div>
        <section>
          <p className="muted">{poster.category}</p>
          <h1>{poster.title}</h1>
          <h2>{poster.price} ₼</h2>
          <p className="meta">Формат 30 × 40 см<br />Матовая бумага, 200 г/м²</p>
          <button className="button" aria-pressed={liked} 
          onClick={() => toggleFavorite(poster.id)}>
            <Icon name="heart" />{liked ? 'Убрать из избранного' : 'В избранное'}
          </button>
        </section>
      </div>
    </>
  );
}
