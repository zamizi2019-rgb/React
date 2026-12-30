import type { ShoppingItem as ShoppingItemType } from '../types';

type Props = {
  item: ShoppingItemType;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

function ShoppingItem({ item, onToggle, onDelete }: Props) {
  return (
    <li className={item.completed ? 'task task--completed' : 'task'}>
      <label className="task__label">
        <input
          type="checkbox"
          checked={item.completed}
          onChange={() => onToggle(item.id)}
        />

        <span className="task__name">{item.name}</span>
      </label>

      <div className="task__details">
        <span className="task__category">{item.category}</span>
        {item.important && <span className="task__important">Важное</span>}
      </div>

      <button
        className="task__delete"
        type="button"
        onClick={() => onDelete(item.id)}
      >
        Удалить
      </button>
    </li>
  );
}

export default ShoppingItem;
