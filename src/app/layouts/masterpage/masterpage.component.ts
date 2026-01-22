import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon'; 
import { AuthService } from 'src/app/core/auth/auth.service';
import { MsalService } from '@azure/msal-angular';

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

   constructor(public msal: MsalService) {  }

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
}
