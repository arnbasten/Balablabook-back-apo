// src/types/review.d.ts
export interface Review {
    id: number;
    rating: string | null;
    review: string | null;
    user_id: number;
    book_id: number;
    created_at: string;
    updated_at: string;
  }
  
  