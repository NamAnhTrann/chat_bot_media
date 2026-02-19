import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ChatBot {
  private readonly local_url = 'http://localhost:1010/api';

  constructor(private http: HttpClient) {}

chat(message: string): Observable<{ reply: string }> {
  return this.http.post<{ reply: string }>(
    `${this.local_url}/chat`,
    { message }  
  );
}

}
