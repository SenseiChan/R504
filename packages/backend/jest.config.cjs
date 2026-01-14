module.exports = {
  testEnvironment: 'node',
  collectCoverageFrom: ['src/**/*.{js,cjs}', '!src/**/*.d.ts'],
  coverageThreshold: {
    global: { statements: 35, branches: 20, functions: 25, lines: 40 }
  }
};
