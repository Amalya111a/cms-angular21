import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MenusService } from '../../../core/services/menus.service';
import { PostsService } from '../../../core/services/posts.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  private menusService = inject(MenusService);
  private postsService = inject(PostsService);

  menusCount = 0;
  postsCount = 0;

  ngOnInit() {
    this.menusService.getMenus().subscribe(m => this.menusCount = m.length);
    this.postsService.getPosts().subscribe(p => this.postsCount = p.length);
  }
}
