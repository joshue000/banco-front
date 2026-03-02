import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, timer } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  loading$: Observable<boolean> = this.loadingSubject.asObservable();

  private MIN_DISPLAY_MS = 200;
  private showTimestamp: number | null = null;

  show() {
    this.showTimestamp = Date.now();
    this.loadingSubject.next(true);
  }

  hide() {
    if (!this.showTimestamp) {
      this.loadingSubject.next(false);
      return;
    }

    const elapsed = Date.now() - this.showTimestamp;
    const remaining = this.MIN_DISPLAY_MS - elapsed;

    if (remaining > 0) {
      timer(remaining).subscribe(() => this.loadingSubject.next(false));
    } else {
      this.loadingSubject.next(false);
    }

    this.showTimestamp = null;
  }
}