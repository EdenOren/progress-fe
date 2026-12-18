import { Environment } from './environment.model';

// Used by `ng serve`. Points at the local Django server.
export const environment: Environment = {
  production: false,
  apiUrl: 'http://localhost:8000/api',
};
