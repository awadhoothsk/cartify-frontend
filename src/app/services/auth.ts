import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private users: User[] = [];
  private loggedInUser: User | null = null;

  register(name: string, email: string, password: string) {
    const user: User = { id: Date.now(), name, email, password };
    this.users.push(user);
  }

  login(email: string, password: string): boolean {
    const found = this.users.find(u => u.email === email && u.password === password);
    if (found) {
      this.loggedInUser = found;
      return true;
    }
    return false;
  }

  logout() {
    this.loggedInUser = null;
  }

  get currentUser(): User | null {
    return this.loggedInUser;
  }
}
