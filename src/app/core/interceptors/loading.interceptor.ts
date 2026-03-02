import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable, finalize, delay } from 'rxjs';
import { LoadingService } from '../services/loading.service';

// [DP-INTERCEPTOR] Interceptor Pattern - Intercepts HTTP requests to add cross-cutting concerns
@Injectable()
export class LoadingInterceptor implements HttpInterceptor {
  constructor(private loadingService: LoadingService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    setTimeout(() => this.loadingService.show(), 0);
    return next.handle(req).pipe(
      finalize(() => setTimeout(() => this.loadingService.hide(), 0))
    );
  }
}