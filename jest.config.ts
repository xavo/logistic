import type {Config} from '@jest/types';
import {config as dotenvConfig} from 'dotenv';

// Cargar las variables de entorno
dotenvConfig({path: '.env.test'});

const config: Config.InitialOptions = {
    preset: 'ts-jest',
    moduleNameMapper: {
        '^@shared/(.*)$': '<rootDir>/src/Shared/$1',
        '^@logistic/(.*)$': '<rootDir>/src/logistic/$1',
        '^@test/(.*)$': '<rootDir>/test/$1',
    },
    resetMocks: true,
    maxWorkers: 2,
    testPathIgnorePatterns: ['/test/src/Features/*'],
};

// eslint-disable-next-line no-restricted-exports
export default config;
