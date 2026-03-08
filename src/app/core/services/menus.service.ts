import { Injectable, inject } from '@angular/core';
import { 
  Firestore, 
  collection, 
  doc, 
  addDoc, 
  deleteDoc, 
  updateDoc,
  query,
  where,
  onSnapshot
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Menu } from '../models/menu.model';

@Injectable({
  providedIn: 'root'
})
export class MenusService {
  private db = inject(Firestore);

  getMenus(): Observable<Menu[]> {
    return new Observable(observer => {
      const colRef = collection(this.db, 'menus');
      const q = query(colRef);
      return onSnapshot(q, snapshot =>
        observer.next(snapshot.docs.map(d => ({ id: d.id, ...(d.data() as object) } as Menu)))
      );
    });
  }

  getMenusByUrl(url: string): Observable<Menu[]> {
    return new Observable(observer => {
      const colRef = collection(this.db, 'menus');
      const q = query(colRef, where('url', '==', url));
      return onSnapshot(q, snapshot =>
        observer.next(snapshot.docs.map(d => ({ id: d.id, ...(d.data() as object) } as Menu)))
      );
    });
  }

  addMenu(menu: Menu) {
    return addDoc(collection(this.db, 'menus'), menu);
  }

  updateMenu(menuId: string, menu: Partial<Menu>) {
    return updateDoc(doc(this.db, `menus/${menuId}`), menu);
  }

  deleteMenu(menuId: string) {
    return deleteDoc(doc(this.db, `menus/${menuId}`));
  }
}
