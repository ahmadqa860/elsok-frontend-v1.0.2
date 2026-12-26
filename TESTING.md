# Testing Documentation

This document explains the testing setup and how to run tests for the elsok-frontend project.

## Test Structure

The project includes comprehensive tests for:

- **Component Tests**: React component testing using React Testing Library
- **Service Tests**: API service testing with mocked HTTP calls
- **Integration Tests**: Testing component interactions and routing

### Test Files

- `src/App.test.js` - Main application component tests
- `src/components/home.test.js` - Home page component tests
- `src/components/utils/navbar.test.js` - Navigation bar component tests
- `src/components/utils/footer.test.js` - Footer component tests
- `src/services/httpService.test.js` - HTTP service API tests
- `src/services/userService.test.js` - User authentication service tests

## Running Tests

### Interactive Mode
```bash
npm test
```
This runs tests in watch mode and will re-run when files change.

### Run All Tests Once
```bash
npm test -- --watchAll=false
```

### Run Tests with Coverage
```bash
npm run test:coverage
```
This generates a coverage report showing how much of your code is covered by tests.

### Run Tests in CI Mode
```bash
npm run test:ci
```
This runs tests in CI mode with coverage reporting, suitable for continuous integration pipelines.

## Coverage Thresholds

The project has configured coverage thresholds (50% minimum):
- Branches: 50%
- Functions: 50%
- Lines: 50%
- Statements: 50%

## Writing New Tests

When adding new components or services, follow these patterns:

### Component Test Example
```javascript
import React from 'react';
import { render, screen } from '@testing-library/react';
import YourComponent from './YourComponent';

// Mock dependencies
jest.mock('./dependency', () => ({
  default: jest.fn()
}));

describe('YourComponent', () => {
  test('renders without crashing', () => {
    render(<YourComponent />);
  });

  test('renders expected content', () => {
    render(<YourComponent />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });
});
```

### Service Test Example
```javascript
import yourService from './yourService';
import http from './httpService';

jest.mock('./httpService');

describe('yourService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('calls API with correct parameters', async () => {
    http.get.mockResolvedValue({ data: 'test' });
    await yourService.getData();
    expect(http.get).toHaveBeenCalledWith('/api/endpoint');
  });
});
```

## Best Practices

1. **Mock External Dependencies**: Always mock external services, APIs, and complex dependencies
2. **Test User Behavior**: Focus on testing what users see and interact with, not implementation details
3. **Keep Tests Isolated**: Each test should be independent and not rely on other tests
4. **Use Descriptive Names**: Test names should clearly describe what they're testing
5. **Test Edge Cases**: Include tests for error states, empty states, and boundary conditions

## Troubleshooting

### Tests Failing After Changes
- Check if you've updated component props or API responses
- Verify mock functions are properly configured
- Ensure all dependencies are properly mocked

### Coverage Not Improving
- Add tests for uncovered code paths
- Check if code is actually being used (remove dead code)
- Verify coverage configuration in package.json

### Memory Issues in Tests
- Use `--watchAll=false` to prevent watch mode memory buildup
- Clean up mocks in `beforeEach` hooks
- Ensure async operations are properly awaited

## Continuous Integration

The `test:ci` script is designed for CI/CD pipelines:
- Runs all tests once (no watch mode)
- Generates coverage reports
- Exits with proper status codes for CI systems
- Fails if coverage thresholds are not met

## Additional Resources

- [React Testing Library Documentation](https://testing-library.com/react)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
