import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Rutapp } from './services/rutapp';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App implements OnInit {
  private rutappService = inject(Rutapp);

  registroData = { nombre: '', email: '', password: '' };
  loginData = { email: '', password: '' };
  rutas: any[] = [];
  mensaje = '';
  error = '';

  ngOnInit(): void {
    this.cargarRutas();
  }

  registrar(): void {
    this.mensaje = '';
    this.error = '';
    this.rutappService.register(
      this.registroData.nombre,
      this.registroData.email,
      this.registroData.password
    ).subscribe({
      next: (res: any) => {
        this.mensaje = 'Registro exitoso.';
        this.registroData = { nombre: '', email: '', password: '' };
        if (res?.token) {
          localStorage.setItem('token', res.token);
        }
      },
      error: (err) => {
        this.error = err?.error?.message || 'No se pudo completar el registro.';
      }
    });
  }

  iniciarSesion(): void {
    this.mensaje = '';
    this.error = '';
    this.rutappService.login(this.loginData.email, this.loginData.password).subscribe({
      next: (res: any) => {
        this.mensaje = 'Inicio de sesión exitoso.';
        if (res?.token) {
          localStorage.setItem('token', res.token);
        }
        this.cargarRutas();
      },
      error: (err) => {
        this.error = err?.error?.message || 'Credenciales inválidas o error de conexión.';
      }
    });
  }

  cargarRutas(): void {
    this.rutappService.obtenerRutas().subscribe({
      next: (res: any) => {
        this.rutas = Array.isArray(res) ? res : (res?.rutas ?? []);
      },
      error: () => {
        this.rutas = [];
      }
    });
  }
}

