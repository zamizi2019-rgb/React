export const categories = ['Геометрия', 'Природа', 'Типографика'] as const;
export type Category = typeof categories[number];
export type Filter = 'Все' | Category;

export type Poster = {
  id: number;
  title: string;
  category: Category;
  price: number;
  image: string;
};

export type NewPoster = Omit<Poster, 'id'>;

export const covers = Array.from({ length: 8 }, (_, i) => '/prints/' + (i + 1) + '.svg');
