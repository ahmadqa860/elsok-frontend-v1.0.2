import {
  login,
  logout,
  register,
  registerUser,
  hasToken,
  default as userService
} from './userService';

describe('userService', () => {
  describe('function exports', () => {
    test('exports login function', () => {
      expect(login).toBeDefined();
      expect(typeof login).toBe('function');
    });

    test('exports logout function', () => {
      expect(logout).toBeDefined();
      expect(typeof logout).toBe('function');
    });

    test('exports register function', () => {
      expect(register).toBeDefined();
      expect(typeof register).toBe('function');
    });

    test('exports registerUser function', () => {
      expect(registerUser).toBeDefined();
      expect(typeof registerUser).toBe('function');
    });

    test('exports hasToken function', () => {
      expect(hasToken).toBeDefined();
      expect(typeof hasToken).toBe('function');
    });
  });

  describe('hasToken', () => {
    test('hasToken returns boolean', () => {
      const result = hasToken();
      expect(typeof result).toBe('boolean');
    });
  });

  describe('default export', () => {
    test('exports all functions', () => {
      expect(userService.login).toBe(login);
      expect(userService.register).toBe(register);
      expect(userService.registerUser).toBe(registerUser);
      expect(userService.hasToken).toBe(hasToken);
      expect(userService.logout).toBe(logout);
    });
  });
});
