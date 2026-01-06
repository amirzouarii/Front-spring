import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8887/api/auth';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/login`,
      { username, password },
      {
        responseType: 'text',  // ✅ Important : accepter du texte
        withCredentials: true,
        observe: 'response'    // Pour avoir accès aux headers
      }
    ).pipe(
      map((response: HttpResponse<string>) => {
        const token = response.body;  // Le token JWT est dans le body
        
        if (token) {
          // Stocker le token
          localStorage.setItem('token', token);
          localStorage.setItem('username', username);
          
          console.log('✅ Token stocké:', token);
        }
        
        return { 
          token: token,
          username: username,
          success: true
        };
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUsername(): string | null {
    return localStorage.getItem('username');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}