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
import { Post } from '../models/post.model';

@Injectable({
  providedIn: 'root'
})
export class PostsService {
  private db = inject(Firestore);

  getPosts(): Observable<Post[]> {
    return new Observable(observer => {
      const colRef = collection(this.db, 'posts');
      const q = query(colRef);
      return onSnapshot(q, snapshot =>
        observer.next(snapshot.docs.map(d => ({ id: d.id, ...(d.data() as object) } as Post)))
      );
    });
  }

  getPostsByMenuId(menuId: string): Observable<Post[]> {
    return new Observable(observer => {
      const colRef = collection(this.db, 'posts');
      const q = query(colRef, where('menu_id', '==', menuId));
      return onSnapshot(q, snapshot =>
        observer.next(snapshot.docs.map(d => ({ id: d.id, ...(d.data() as object) } as Post)))
      );
    });
  }

  addPost(post: Post) {
    return addDoc(collection(this.db, 'posts'), post);
  }

  updatePost(postId: string, post: Partial<Post>) {
    return updateDoc(doc(this.db, `posts/${postId}`), post);
  }

  deletePost(postId: string) {
    return deleteDoc(doc(this.db, `posts/${postId}`));
  }
}
