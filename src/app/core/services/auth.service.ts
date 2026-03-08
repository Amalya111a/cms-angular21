import { Injectable, inject } from '@angular/core';
import { Auth, signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged } from '@angular/fire/auth';
import { Firestore, doc, setDoc, getDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private auth = inject(Auth);
  private db = inject(Firestore);

  user$: Observable<User | null> = new Observable(observer => {
    return onAuthStateChanged(this.auth, async firebaseUser => {
      if (firebaseUser) {
        const userRef = doc(this.db, `users/${firebaseUser.uid}`);
        const snap = await getDoc(userRef);
        if (snap.exists()) {
          observer.next(snap.data() as User);
        } else {
          await this.updateUser(firebaseUser);
          const newSnap = await getDoc(userRef);
          observer.next(newSnap.data() as User);
        }
      } else {
        observer.next(null);
      }
    });
  });

  async loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    const credential = await signInWithPopup(this.auth, provider);
    await this.updateUser(credential.user);
  }

  async updateUser(user: any) {
    const userRef = doc(this.db, `users/${user.uid}`);
    const data: User = {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      roles: { subscriber: true }
    };
    await setDoc(userRef, data, { merge: true });
  }

  logout() {
    return signOut(this.auth);
  }
}
