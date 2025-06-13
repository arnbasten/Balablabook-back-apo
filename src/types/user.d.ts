export interface User {
  id: number;
  lastname: string;
  firstname: string;
  email: string;
  password: string;
  pseudo: string;
  created_at: string;
  updated_at: string;
}

export interface UserToCreate {
  lastname: string;
  firstname: string;
  email: string;
  password: string;
  pseudo: string;
}