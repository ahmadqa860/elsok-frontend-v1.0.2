import http from './httpService';

describe('httpService', () => {
  test('exports http methods', () => {
    expect(http.get).toBeDefined();
    expect(http.post).toBeDefined();
    expect(http.put).toBeDefined();
    expect(http.patch).toBeDefined();
    expect(http.delete).toBeDefined();
  });

  test('http methods are functions', () => {
    expect(typeof http.get).toBe('function');
    expect(typeof http.post).toBe('function');
    expect(typeof http.put).toBe('function');
    expect(typeof http.patch).toBe('function');
    expect(typeof http.delete).toBe('function');
  });
});
