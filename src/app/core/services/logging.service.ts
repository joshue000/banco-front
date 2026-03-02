import { Injectable } from '@angular/core';

import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class LoggingService {
  error(message: string, error?: any): void {
    if (!environment.production) {
      console.error(message, error);
    }
  }
}
