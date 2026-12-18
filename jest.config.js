const nextJest = require('next/jest');

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: './'
});

// Add any custom config to be passed to Jest
const customJestConfig = {
  // Add more setup options before each test is run
  // setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  // if using TypeScript with a baseUrl set to the root directory then you need the below for alias' to work
  moduleDirectories: ['node_modules', '<rootDir>/'],
  // Ignore build output (e.g. `.next/standalone/package.json` collides with ours).
  modulePathIgnorePatterns: ['<rootDir>/.next/'],
  testEnvironment: 'jest-environment-jsdom',
  testEnvironmentOptions: {
    customExportConditions: ['node', 'require', 'default']
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@bufbuild/protobuf/codegenv2$':
      '<rootDir>/node_modules/@bufbuild/protobuf/dist/cjs/codegenv2/index.js',
    '^@components(.*)$': '<rootDir>/components$1',
    '^@config(.*)$': '<rootDir>/config$1',
    '^@contexts(.*)$': '<rootDir>/contexts$1',
    '^@interfaces(.*)$': '<rootDir>/interfaces$1',
    '^@lib(.*)$': '<rootDir>/lib$1',
    '^@states(.*)$': '<rootDir>/states$1',
    '^@svg(.*)$': '<rootDir>/assets/svg$1',
    '^@styles(.*)$': '<rootDir>/styles$1'
  }
};

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
module.exports = createJestConfig(customJestConfig);
