import { ChuckerInterceptor } from '@iuzairaslam/react-native-chuck-interceptor';
import axios from 'axios';

const BASE_URL = 'https://api-v3.mbta.com';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

const chucker = ChuckerInterceptor.axiosInterceptors();

apiClient.interceptors.request.use(chucker.request.onFulfilled as any);
apiClient.interceptors.response.use(
  chucker.response.onFulfilled as any,
  chucker.response.onRejected,
);
