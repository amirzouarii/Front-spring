import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environements/environment';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'  // ← DOIT ÊTRE LÀ !
})
export class ChatService {
  private apiUrl = environment.apiUrl;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  sendMessage(message: string): Observable<string> {
    const token = this.authService.getToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.get(`${this.apiUrl}/api/agent/ask?message=${encodeURIComponent(message)}`, {
      headers,
      responseType: 'text'
    });
  }
}