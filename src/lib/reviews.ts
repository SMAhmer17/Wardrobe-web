export const RATING = 4.9;
export const REVIEW_COUNT = 1240;

export type Review = {
  id: string;
  title: string;
  body: string;
  author: string;
  product: string;
};

export const REVIEWS: Review[] = [
  {
    id: "1",
    title: "Exactly as pictured",
    body: "The fabric feels so much better in person and the fit was perfect. Ordering again for sure.",
    author: "Ayesha K.",
    product: "Floral Wrap Dress",
  },
  {
    id: "2",
    title: "Dresses up or down so easily",
    body: "Wore it to work with flats and again for dinner with heels. Such a versatile piece.",
    author: "Sana R.",
    product: "Pleated Midi Skirt",
  },
  {
    id: "3",
    title: "Beautiful embroidery",
    body: "The detailing is so fine, doesn't look like something in this price range at all.",
    author: "Hina M.",
    product: "Embroidered Kurti",
  },
  {
    id: "4",
    title: "Fast delivery, lovely packaging",
    body: "Ordered on a Tuesday, had it by the weekend. Everything arrived neatly packed.",
    author: "Zara A.",
    product: "Chiffon Scarf Dress",
  },
  {
    id: "5",
    title: "Perfect for everyday wear",
    body: "Comfortable, breathable, and pairs with everything. My new go-to set.",
    author: "Mahnoor S.",
    product: "Cotton Co-ord Set",
  },
  {
    id: "6",
    title: "Got so many compliments",
    body: "Wore it to a friend's mehndi and felt so put together. Worth every rupee.",
    author: "Farah I.",
    product: "Satin Slip Dress",
  },
];
