// API Configuration
export const SERVER_CONFIG = {
  development: {
    host: "10.0.2.2", // Android emulator localhost
    port: "8001",
    protocol: "http",
    get baseUrl() {
      return `${this.protocol}://${this.host}:${this.port}`;
    },
    get apiUrl() {
      return `${this.baseUrl}/api`;
    }
  }
};

export const CURRENT_ENV = "development";
export const serverConfig = SERVER_CONFIG[CURRENT_ENV];

export const config = {
  server: {
    baseUrl: serverConfig.baseUrl,
    apiUrl: serverConfig.apiUrl,
  },
  website: {
    baseUrl: serverConfig.baseUrl,
    loginUrl: `${serverConfig.baseUrl}/`,
    subscribeUrl: `${serverConfig.baseUrl}/`,
    supportUrl: `${serverConfig.baseUrl}/support`,
  },
  api: {
    timeout: 30000,
  },
  app: {
    name: "Gym Mobile",
    version: "1.0.0",
  },
};
