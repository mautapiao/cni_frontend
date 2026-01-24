import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon'; 
import { AuthService } from 'src/app/core/auth/auth.service';
import { MsalService } from '@azure/msal-angular';
import { DefaultBackendService } from 'src/app/service/default-backend.service';

@Component({
  selector: 'app-masterpage',
  standalone: true,
  imports: [RouterOutlet, 
    RouterLink, 
    RouterLinkActive, 
    CommonModule, 
    MatButtonModule, 
    MatIconModule],
  templateUrl: './masterpage.component.html',
  styleUrls: ['./masterpage.component.css']
})
export class MasterpageComponent implements OnInit {
 
  displayName = '—';
  email = '—';
  role = 'OPERADOR'; //el rol se debe traer del baken

  loading = false;
  error: string | null = null;
  response: any = null;
  
   constructor(public msal: MsalService, private backend: DefaultBackendService) {  }

  ngOnInit(): void {
    const account =
      this.msal.instance.getActiveAccount()
      ?? this.msal.instance.getAllAccounts()[0];

    if (!account) return;

    //setea la cuenta activa 
    this.msal.instance.setActiveAccount(account);

    //claims del ID token (donde esta nombre/correo)
    const claims: any = account.idTokenClaims ?? {};

    this.displayName =
      claims.name
      ?? claims.given_name
      ?? account.name
      ?? '—';

    this.email =
      claims.emails?.[0]
      ?? claims.email
      ?? account.username
      ?? '—';
  }

  probarEndpoint() {
    this.loading = true;
    this.error = null;
    this.response = null;

    this.backend.getUsuario(1).subscribe({
      next: (data) => {
        this.response = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error ? JSON.stringify(err.error) : (err?.message ?? 'Error desconocido');
        this.loading = false;
      }
    });
  }
}
