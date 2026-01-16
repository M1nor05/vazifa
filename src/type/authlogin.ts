export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuth: boolean;
}

export interface LoginResponse extends User {
  token: string;
 
}
