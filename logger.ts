import winston from 'winston';

const { combine, timestamp, printf, colorize } = winston.format;

const line = printf(({ level, message, timestamp: ts }) =>
    `${ts} [${level}]: ${message}`);

    
export const logger = winston.createLogger({
    level: process.env.LOG_LEVEL ??'info',
    format: combine(timestamp({format: 'YYYY-MM-DD HH:mm:ss'}), line),
    transports: [
        new winston.transports.Console({
            format: combine(colorize(), timestamp ({format: 'YYYY-MM-DD HH:mm:ss'}), line),
        }),
        new winston.transports.File({ filename: 'logs/test-run.log'})
    ],
});
