export type AppContext = {
  userId?: string;
  requestId: string;
  timestamp: number;
};

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: number;
};

export type ErrorResponse = {
  success: false;
  error: string;
  statusCode: number;
  timestamp: number;
};
