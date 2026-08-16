
describe('Hello World Application', () => {
  let consoleSpy;

  beforeEach(() => {
    // Spy on console.log and prevent it from actually printing to terminal during tests
    consoleSpy = jest.spyOn(console, 'log').mockImplementation();
  });

  afterEach(() => {
    // Restore the original console.log implementation
    consoleSpy.mockRestore();
    // Clear the module cache so that index.js is re-evaluated for each test
    jest.resetModules();
  });

  test('should print "Hello, World!" to stdout', () => {
    // Require the entry point to execute its logic
    require('./index.js');

    // Assert that console.log was called with the expected message
    expect(consoleSpy).toHaveBeenCalledWith('Hello, World!');
  });
});
