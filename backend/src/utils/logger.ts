/**
 * Logger Configuration
 * Winston-based logging system with different levels and formats
 */

import winston from 'winston';
import path from 'path';

// Define custom log levels and colors
const customLevels = {
  levels: {
    error: 0,
    warn: 1,
    info: 2,
    http: 3,
    debug: 4,
  },
  colors: {
    error: 'red',
    warn: 'yellow',
    info: 'green',
    http: 'magenta',
    debug: 'blue',
  },
};

// Add colors to winston
winston.addColors(customLevels.colors);

// Define log format
const logFormat = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.errors({ stack: true }),
  winston.format.json(),
  winston.format.printf(({ timestamp, level, message, stack, ...meta }) => {
    let log = `[${timestamp}] ${level.toUpperCase()}: ${message}`;
    
    // Add stack trace for errors
    if (stack) {
      log += `\n${stack}`;
    }
    
    // Add metadata if present
    if (Object.keys(meta).length > 0) {
      log += `\n${JSON.stringify(meta, null, 2)}`;
    }
    
    return log;
  })
);

// Create logs directory if it doesn't exist
const logsDir = path.join(process.cwd(), 'logs');

// Define transports based on environment
const transports: winston.transport[] = [
  // Console transport for development
  new winston.transports.Console({
    level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
    format: winston.format.combine(
      winston.format.colorize({ all: true }),
      winston.format.simple()
    ),
  }),
];

// Add file transports for production
if (process.env.NODE_ENV === 'production') {
  transports.push(
    // Error logs
    new winston.transports.File({
      filename: path.join(logsDir, 'error.log'),
      level: 'error',
      format: logFormat,
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    }),
    
    // Combined logs
    new winston.transports.File({
      filename: path.join(logsDir, 'combined.log'),
      format: logFormat,
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    }),
  );
}

// Create the logger instance
export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || (process.env.NODE_ENV === 'production' ? 'info' : 'debug'),
  levels: customLevels.levels,
  format: logFormat,
  defaultMeta: { 
    service: 'imazyn-api',
    version: process.env.npm_package_version || '1.0.0'
  },
  transports,
  // Don't exit on handled exceptions
  exitOnError: false,
});

// Handle uncaught exceptions and unhandled rejections
if (process.env.NODE_ENV === 'production') {
  logger.exceptions.handle(
    new winston.transports.File({
      filename: path.join(logsDir, 'exceptions.log'),
      format: logFormat,
    })
  );
  
  logger.rejections.handle(
    new winston.transports.File({
      filename: path.join(logsDir, 'rejections.log'),
      format: logFormat,
    })
  );
}

// Create a stream for Morgan HTTP logging
export const logStream = {
  write: (message: string) => {
    logger.http(message.trim());
  },
};

/**
 * Custom logging functions for different contexts
 */
export const dbLogger = {
  query: (query: string, params?: any) => {
    logger.debug('Database Query', { query, params });
  },
  error: (error: Error, context?: string) => {
    logger.error('Database Error', { error: error.message, stack: error.stack, context });
  },
};

export const authLogger = {
  login: (userId: string, ip: string) => {
    logger.info('User Login', { userId, ip });
  },
  register: (email: string, ip: string) => {
    logger.info('User Registration', { email, ip });
  },
  logout: (userId: string) => {
    logger.info('User Logout', { userId });
  },
  failed: (email: string, reason: string, ip: string) => {
    logger.warn('Authentication Failed', { email, reason, ip });
  },
};

export const apiLogger = {
  request: (method: string, url: string, userId?: string, ip?: string) => {
    logger.http('API Request', { method, url, userId, ip });
  },
  error: (error: Error, context: string) => {
    logger.error('API Error', { error: error.message, stack: error.stack, context });
  },
};

// Export default logger
export default logger;
