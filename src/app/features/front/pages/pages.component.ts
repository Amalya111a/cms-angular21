import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MenusService } from '../../../core/services/menus.service';
import { PostsService } from '../../../core/services/posts.service';
import { Post } from '../../../core/models/post.model';

@Component({
  selector: 'app-pages',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './pages.component.html',
  styleUrls: ['./pages.component.scss']
})
export class PagesComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private menusService = inject(MenusService);
  private postsService = inject(PostsService);

  postsList: Post[] = [];

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.menusService.getMenusByUrl(params['url']).subscribe(menus => {
        if (menus.length > 0) {
          this.postsService.getPostsByMenuId(menus[0].id!).subscribe(posts => {
            this.postsList = posts;
          });
        }
      });
    });
  }
}
