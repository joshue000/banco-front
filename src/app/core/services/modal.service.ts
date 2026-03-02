import { Injectable } from '@angular/core';
import { BehaviorSubject, timer } from 'rxjs';

import { TIMING_CONFIG } from 'src/app/constants/timing.constants';

export interface ModalConfig {
  type: 'success' | 'error' | 'delete';
  message: string;
  duration: number;
  title?: string;
  productName?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

// [DP-SINGLETON] Singleton Pattern - Single instance service provided at root level
// [DP-OBSERVER] Observer Pattern - Uses RxJS BehaviorSubject for reactive state
@Injectable({ providedIn: 'root' })
export class ModalService {
  private modalSubject = new BehaviorSubject<ModalConfig | null>(null);
  modal$ = this.modalSubject.asObservable();

  showSuccess(message: string, duration = TIMING_CONFIG.MODAL_DISPLAY_MS): void {
    this.show({ type: 'success', message, duration });
  }

  showError(message: string, duration = TIMING_CONFIG.MODAL_DISPLAY_MS): void {
    this.show({ type: 'error', message, duration });
  }

  showDeleteConfirmation(productName: string, onConfirm: () => void, onCancel: () => void): void {
    this.modalSubject.next({
      type: 'delete',
      message: `¿Desea eliminar el producto ${productName}?`,
      duration: 0,
      productName,
      onConfirm,
      onCancel
    });
  }

  close(): void {
    this.modalSubject.next(null);
  }

  private show(config: ModalConfig): void {
    this.modalSubject.next(config);
    if (config.duration > 0) {
      timer(config.duration).subscribe(() => this.modalSubject.next(null));
    }
  }
}