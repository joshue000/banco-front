import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { AppError } from 'src/app/features/products/models/error.model';

// [DP-SINGLETON] Singleton Pattern - Single instance service
// [DP-STRATEGY] Strategy Pattern - Handles different error types with specific strategies
@Injectable({ providedIn: 'root' })
export class ErrorHandlerService {
  handleHttpError(error: HttpErrorResponse): AppError {
    if (error.status === 0) {
      return { message: 'Error de conexión', code: 'NETWORK_ERROR' };
    }
    if (error.status === 404) {
      return { message: 'Recurso no encontrado', code: 'NOT_FOUND' };
    }
    if (error.status >= 500) {
      return { message: 'Error del servidor', code: 'SERVER_ERROR' };
    }
    return { 
      message: error.error?.message || 'Error desconocido',
      code: 'UNKNOWN_ERROR',
      statusCode: error.status
    };
  }
}