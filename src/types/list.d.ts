import { Book } from "./book.d.ts";
// src/types/list.d.ts
export interface List {
  id: number;
  name: string;
  user_id: number;
  created_at: string;
  updated_at: string;
  books?: Book[]
}

export interface ICreateList {
  user_id: number;
  name: string;
}