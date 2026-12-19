// Book catalog + order helpers, shared by the order page, admin and the Netlify Function.

export const BOOKS = [
  {
    id: 'nah2pb', group: 'nah2', title: 'National Archive Hunters #2: Eternal Flame', short: 'National Archive Hunters #2',
    format: 'Paperback', price: 12, grades: 'Grades 3-7', cover: '/images/covers/eternal flame cover.webp',
    awards: ['JLG Gold Standard Selection'],
    blurb: "Twins Ike and Iris Carter race from D.C. to Paris to New York on the trail of one of America's most iconic treasures, before it disappears like smoke!"
  },
  {
    id: 'nah2', group: 'nah2', title: 'National Archive Hunters #2: Eternal Flame', short: 'National Archive Hunters #2',
    format: 'Hardback', price: 15, grades: 'Grades 3-7', cover: '/images/covers/eternal flame cover.webp',
    awards: ['JLG Gold Standard Selection'],
    blurb: "Twins Ike and Iris Carter race from D.C. to Paris to New York on the trail of one of America's most iconic treasures, before it disappears like smoke!"
  },
  {
    id: 'nah1', group: 'nah1', title: 'National Archive Hunters #1: Capitol Chase', short: 'National Archive Hunters #1',
    format: 'Paperback', price: 12, grades: 'Grades 3-7', cover: '/images/covers/capitol chase cover.webp',
    awards: ['Booklist starred review', 'JLG Gold Standard Selection'],
    blurb: "Ten-year-old twins Iris and Ike race to find the thief stealing valuable historical artifacts before their family's framed for the crimes."
  },
  {
    id: 'nah1hb', group: 'nah1', title: 'National Archive Hunters #1: Capitol Chase', short: 'National Archive Hunters #1',
    format: 'Hardback', price: 15, grades: 'Grades 3-7', cover: '/images/covers/capitol chase cover.webp',
    awards: ['Booklist starred review', 'JLG Gold Standard Selection'],
    blurb: "Ten-year-old twins Iris and Ike race to find the thief stealing valuable historical artifacts before their family's framed for the crimes."
  },
  {
    id: 'nobody', title: 'The Not-So-Boring Letters of Private Nobody', short: 'Private Nobody',
    format: 'Paperback', price: 12, grades: 'Grades 4-8', cover: '/images/covers/Private Nobody cover.webp',
    awards: ['Winner: Magnolia Book Award', "Bank Street's Best Book", "ILA Teachers' Choices", 'JLG Gold Standard Selection'],
    blurb: "A trio of seventh graders become one another's first friends as they discover the secrets of a Civil War soldier during a social studies project gone wrong."
  },
  {
    id: 'endworld', title: "It's the End of the World as I Know It", short: 'End of the World',
    format: 'Hardback', price: 15, grades: 'Grades 5-8', cover: '/images/covers/End of the world cover.webp',
    awards: ['School Library Journal starred review', 'Nominated: Virginia Readers\' Choice, Missouri Truman, Oklahoma Sequoyah & South Dakota Teen awards', 'JLG Gold Standard Selection'],
    blurb: 'Twelve-year-old Derrick thinks the world is ending in nineteen days, and his friends have to pull him from his doomsday ways in this moving novel about grief, hope, and family.'
  },
  {
    id: 'ofn', title: 'Operation Final Notice', short: 'Operation Final Notice',
    format: 'Paperback', price: 12, grades: 'Grades 4-8', cover: '/images/covers/Operation Final Notice Cover.webp',
    awards: ['Nominated: Washington State Sasquatch Award'],
    blurb: 'Ronny has four weeks to save the family car from repossession. His best friend Jo has the same four weeks to beat stage fright and nail a cello audition.'
  },
  {
    id: 'league', title: 'The League of American Traitors', short: 'League of American Traitors',
    format: 'Hardback', price: 15, grades: 'Grades 7+ (YA)', cover: '/images/covers/League of American Traitors Cover.webp',
    awards: [],
    blurb: "At his father's funeral, seventeen-year-old Jasper learns he's the last living descendant of Benedict Arnold, and he's swept into a secret society of traitors' descendants where he must clear Arnold's name or pay the ultimate price."
  }
];

export const CAMP_Q = "Do you want more info about Matt's creative writing camp this summer?";
export const CAMP_YES = 'Yes! (Matt will email you a flyer!)';
export const CAMP_NO = 'No thanks (Matt will probably still email you a flyer hahahah)';
export const POD_Q = 'Matt hosts a hilarious and informative history podcast for students called AMERICAN MADE—100% free. Do you want him to send you series drops?';
export const POD_YES = 'COUNT ME IN!';
export const POD_NO = "Nah, I'll keep listening to boring stuff or scary world news";

export const MAX_QTY = 20;

// Name with format, e.g. "National Archive Hunters #1 (Hardback)".
export function bookLabel(id, fallback = '') {
  const b = BOOKS.find(x => x.id === id);
  return b ? `${b.short} (${b.format})` : fallback;
}

// Paperbacks used to default to $10, and order pages saved before Dec 2026 stored that
// default for every school. A stored price equal to the old default means "use the default".
const OLD_DEFAULTS = { nah1: 10, nobody: 10, ofn: 10 };

// The price a school pays for a book: its own override, else the catalog default.
export function priceFor(settings = {}, book) {
  const v = (settings.prices || {})[book.id];
  if (v === '' || v == null || !Number.isFinite(Number(v))) return book.price;
  if (OLD_DEFAULTS[book.id] === Number(v)) return book.price;
  return Number(v);
}

// Books offered on a school's page, with that school's prices applied.
export function booksFor(settings = {}) {
  const hidden = new Set(settings.hidden || []);
  return BOOKS.filter(b => !hidden.has(b.id)).map(b => ({ ...b, price: priceFor(settings, b) }));
}

export function orderTotal(items) {
  return (items || []).reduce((s, it) => s + (Number(it.qty) || 0) * (Number(it.price) || 0), 0);
}

export function slugify(s) {
  return String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
}
