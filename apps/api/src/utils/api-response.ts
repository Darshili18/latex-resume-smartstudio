export type ApiResponseType<T = unknown> = {
  success: boolean;
  message: string;
  data?: T;
};

export const apiResponse = <T>(
  message: string,
  data?: T
): ApiResponseType<T> => {
  return {
    success: true,
    message,
    data,
  };
};