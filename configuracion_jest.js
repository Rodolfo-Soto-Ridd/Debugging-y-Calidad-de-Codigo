module.exports = {
  collectCoverage: true,
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/index.js',           // Archivo de entrada
    '!src/**/*.test.{js,jsx,ts,tsx}', // Tests
    '!src/**/*.spec.{js,jsx,ts,tsx}', // Specs
    '!src/**/*.stories.{js,jsx,ts,tsx}', // Storybook
    '!src/**/types/**',        // Archivos de tipos
  ],
  coverageDirectory: 'coverage',
  coverageReporters: [
    'text',      // Consola
    'html',      // HTML detallado
    'lcov',      // Para CI/CD
    'json'       // Para herramientas externas
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    },
    // Umbrales específicos por archivo/carpeta
    'src/components/': {
      branches: 90,
      functions: 90
    },
    'src/utils/': {
      branches: 95,
      functions: 95
    }
  }
};