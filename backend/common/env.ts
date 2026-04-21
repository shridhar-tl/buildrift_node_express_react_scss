const {
    USE_HTTPS = 'true',
    PORT = USE_HTTPS === 'true' ? '443' : '5005',
    CORS_ORIGIN = '*',
    JWT_SECRET = '',
    JWT_ISSUER = '',
    JWT_AUDIENCE = '',
    NODE_ENV = 'development',
} = process.env;

const useHttps = USE_HTTPS === 'true';
const serverPort = parseInt(PORT, 10);
const corsOrigin = CORS_ORIGIN === '*' ? '*' : CORS_ORIGIN.split(',').map((value) => value.trim()).filter(Boolean);
const jwtSecret = JWT_SECRET;
const jwtIssuer = JWT_ISSUER || undefined;
const jwtAudience = JWT_AUDIENCE || undefined;
const isProduction = NODE_ENV === 'production';

export { useHttps, serverPort, corsOrigin, jwtSecret, jwtIssuer, jwtAudience, isProduction };
