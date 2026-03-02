import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',              // Permet à Jest de comprendre TypeScript
  testEnvironment: 'node',        // Contexte Node (pas navigateur)
  roots: ['<rootDir>/tests'],     // Dossier où chercher les tests
  moduleFileExtensions: ['ts', 'js', 'json'],
  collectCoverage: true,          // Génère un rapport de couverture
  coverageDirectory: 'coverage',  // Dossier où mettre la couverture
  coverageReporters: ['text', 'lcov', 'html'], // Formats disponibles
  clearMocks: true,               // Nettoie les mocks entre les tests
};

export default config;