import axios, { AxiosInstance, AxiosRequestConfig, Method } from "axios";

// Create Axios instance
export const axiosInstance: AxiosInstance = axios.create({});

// Define the function type for apiConnector
interface ApiConnectorConfig<T = any> {
  method: Method;
  url: string;
  bodyData?: T;
  headers?: Record<string, string>;
  params?: Record<string, any>;
}

// Generic return type for better inference
export const apiConnector = async <T = any>({
  method,
  url,
  bodyData,
  headers,
  params,
}: ApiConnectorConfig): Promise<T> => {
  const config: AxiosRequestConfig = {
    method,
    url,
    data: bodyData ?? null,
    headers: headers ?? {},
    params: params ?? {},
  };

  const response = await axiosInstance(config);
  return response.data as T;
};
