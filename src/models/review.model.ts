// src/services/review.service.ts
import { client } from '../config/db';
import { Review } from '../types/review';
export const getBookReviews = async (bookId: number): Promise<Review[]> => {
  return client.query<Review>('SELECT * FROM "review" WHERE book_id = $1', [bookId]);
};
export const createReview = async (
  userId: number,
  bookId: number,
  rating: string,
  review: string
): Promise<Review> => {
  const result = await client.query<Review>(
    `INSERT INTO "review" (user_id, book_id, rating, review)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [userId, bookId, rating, review]
  );
  return result[0];
};