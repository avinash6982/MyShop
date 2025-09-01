// Mock for react-native-restart in test environment
const mockRNRestart = {
  Restart: jest.fn(() => {
    console.log('Mock RNRestart.Restart() called');
    // In tests, we don't actually restart, just log
  }),
};

export default mockRNRestart;
