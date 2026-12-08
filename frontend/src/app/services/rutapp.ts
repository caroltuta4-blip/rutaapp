import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class Rutapp {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  login(email: string, password: string) {
    return this.http.post(`${this.apiUrl}/auth/login`, { email, password });
  }

  register(nombre: string, email: string, password: string) {
    return this.http.post(`${this.apiUrl}/auth/register`, { nombre, email, password });
  }

  obtenerRutas() {
    return this.http.get(`${this.apiUrl}/rutas`);
  }
}