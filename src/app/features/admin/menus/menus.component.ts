import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MenusService } from '../../../core/services/menus.service';
import { ConfirmationDialogComponent } from '../../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { Menu } from '../../../core/models/menu.model';

@Component({
  selector: 'app-menus',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatTableModule, MatSortModule, MatPaginatorModule,
    MatButtonModule, MatIconModule, MatInputModule,
    MatFormFieldModule, MatDialogModule
  ],
  templateUrl: './menus.component.html',
  styleUrls: ['./menus.component.scss']
})
export class MenusComponent implements OnInit {
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  private menusService = inject(MenusService);
  private dialog = inject(MatDialog);

  menuDetails: Menu = { title: '', url: '' };
  dataSource = new MatTableDataSource<Menu>();
  displayedColumns = ['id', 'title', 'url', 'actions'];

  ngOnInit() {
    this.menusService.getMenus().subscribe(data => {
      this.dataSource.data = data;
    });
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  addMenu() {
    if (!this.menuDetails.title || !this.menuDetails.url) return;
    this.menusService.addMenu(this.menuDetails);
    this.menuDetails = { title: '', url: '' };
  }

  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }

  deleteMenu(menuId: string) {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, { width: '300px' });
    dialogRef.afterClosed().subscribe(result => {
      if (result === 'true') this.menusService.deleteMenu(menuId);
    });
  }
}
