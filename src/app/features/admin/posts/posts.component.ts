import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { PostsService } from '../../../core/services/posts.service';
import { MenusService } from '../../../core/services/menus.service';
import { ConfirmationDialogComponent } from '../../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { Post } from '../../../core/models/post.model';
import { Menu } from '../../../core/models/menu.model';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatTableModule, MatSortModule, MatPaginatorModule,
    MatButtonModule, MatIconModule, MatInputModule,
    MatFormFieldModule, MatSelectModule, MatDialogModule
  ],
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.scss']
})
export class PostsComponent implements OnInit {
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  private postsService = inject(PostsService);
  private menusService = inject(MenusService);
  private dialog = inject(MatDialog);
  private fb = inject(FormBuilder);

  menusList: Menu[] = [];
  dataSource = new MatTableDataSource<Post>();
  displayedColumns = ['id', 'title', 'menu_id', 'content', 'actions'];

  postForm = this.fb.group({
    title: ['', Validators.required],
    menu_id: ['', Validators.required],
    content: ['', Validators.required]
  });

  ngOnInit() {
    this.postsService.getPosts().subscribe(data => {
      this.dataSource.data = data;
    });
    this.menusService.getMenus().subscribe(data => {
      this.menusList = data;
    });
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  addPost() {
    if (this.postForm.invalid) return;
    this.postsService.addPost(this.postForm.value as Post);
    this.postForm.reset();
  }

  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }

  getMenuTitle(menuId: string): string {
    return this.menusList.find(m => m.id === menuId)?.title || menuId;
  }

  deletePost(postId: string) {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, { width: '300px' });
    dialogRef.afterClosed().subscribe(result => {
      if (result === 'true') this.postsService.deletePost(postId);
    });
  }
}
