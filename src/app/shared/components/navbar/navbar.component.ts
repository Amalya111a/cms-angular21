import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../../core/services/auth.service';
import { MenusService } from '../../../core/services/menus.service';
import { User } from '../../../core/models/user.model';
import { Menu } from '../../../core/models/menu.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule
  ],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  authService = inject(AuthService);
  private menusService = inject(MenusService);

  user: User | null = null;
  menusList: Menu[] = [];

  ngOnInit() {
    this.authService.user$.subscribe(user => this.user = user);
    this.menusService.getMenus().subscribe(menus => this.menusList = menus);
  }
}