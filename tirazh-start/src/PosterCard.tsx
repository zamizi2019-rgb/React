import { Link } from 'react-router';
import { Icon } from './Ui';
import type { Poster } from './types';

type Props = {
  poster: Poster;
  liked: boolean;
  onToggle: (id: number) => void;
};

export function PosterCard({ poster, liked, onToggle }: Props) {
  // TODO 2. Подставьте данные из poster. В шаге 5 замените / на ссылку с id.
  return (
    <article>
      <Link to={`/poster/${poster.id}`}>
        <div className="stage"><img src={poster.image} alt="" /></div>
        <div className="caption">
          <h2>{poster.title}</h2>
          <strong>{poster.price} ₼</strong>
        </div>
        <span className="muted">{poster.category}</span>
      </Link>
      {/* TODO 4. Свяжите aria-pressed и onClick с props. */}
      <button className="heart" aria-pressed={liked}
        onClick={() => onToggle(poster.id)}
        aria-label={(liked ? 'Убрать из избранного: ' : 'В избранное: ') + poster.title}>
        <Icon name="heart" />
      </button>
    </article>
  );
}
