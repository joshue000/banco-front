export interface AppError {
  message: string;
  code?: string;
  statusCode?: number;
  details?: unknown;
}
