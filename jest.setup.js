// Jest setup file for test environment configuration

// Mock react-native-restart
jest.mock('react-native-restart', () => ({
  Restart: jest.fn(() => {
    console.log('Mock RNRestart.Restart() called');
  }),
}));

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(),
  getItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}));

// Mock react-native-reanimated
jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

// Mock react-native-gesture-handler
jest.mock('react-native-gesture-handler', () => {
  const View = require('react-native/Libraries/Components/View/View');
  return {
    Swipeable: View,
    DrawerLayout: View,
    State: {},
    ScrollView: View,
    Slider: View,
    Switch: View,
    TextInput: View,
    ToolbarAndroid: View,
    ViewPagerAndroid: View,
    DrawerLayoutAndroid: View,
    WebView: View,
    NativeViewGestureHandler: View,
    TapGestureHandler: View,
    FlingGestureHandler: View,
    ForceTouchGestureHandler: View,
    LongPressGestureHandler: View,
    PanGestureHandler: View,
    PinchGestureHandler: View,
    RotationGestureHandler: View,
    State: {},
    Directions: {},
    gestureHandlerRootHOC: jest.fn((el) => el),
    Swipeable: View,
    DrawerLayout: View,
    TouchableHighlight: View,
    TouchableNativeFeedback: View,
    TouchableOpacity: View,
    TouchableWithoutFeedback: View,
  };
});

// Mock react-native-screens
jest.mock('react-native-screens', () => {
  const RNScreens = require('react-native-screens/mock');
  return RNScreens;
});

// Mock react-native-safe-area-context
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: ({ children }) => children,
  SafeAreaView: ({ children }) => children,
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));

// Mock react-native-svg
jest.mock('react-native-svg', () => {
  const React = require('react');
  const Svg = ({ children, ...props }) => React.createElement('svg', props, children);
  Svg.Circle = ({ ...props }) => React.createElement('circle', props);
  Svg.Rect = ({ ...props }) => React.createElement('rect', props);
  Svg.Path = ({ ...props }) => React.createElement('path', props);
  Svg.G = ({ children, ...props }) => React.createElement('g', props, children);
  Svg.Text = ({ children, ...props }) => React.createElement('text', props, children);
  Svg.Line = ({ ...props }) => React.createElement('line', props);
  Svg.Polyline = ({ ...props }) => React.createElement('polyline', props);
  Svg.Polygon = ({ ...props }) => React.createElement('polygon', props);
  Svg.Ellipse = ({ ...props }) => React.createElement('ellipse', props);
  Svg.Defs = ({ children, ...props }) => React.createElement('defs', props, children);
  Svg.Use = ({ ...props }) => React.createElement('use', props);
  Svg.Symbol = ({ children, ...props }) => React.createElement('symbol', props, children);
  Svg.Image = ({ ...props }) => React.createElement('image', props);
  Svg.ClipPath = ({ children, ...props }) => React.createElement('clipPath', props, children);
  Svg.LinearGradient = ({ children, ...props }) => React.createElement('linearGradient', props, children);
  Svg.RadialGradient = ({ children, ...props }) => React.createElement('radialGradient', props, children);
  Svg.Stop = ({ ...props }) => React.createElement('stop', props);
  Svg.Pattern = ({ children, ...props }) => React.createElement('pattern', props, children);
  Svg.Mask = ({ children, ...props }) => React.createElement('mask', props, children);
  return Svg;
});

// Mock react-native-worklets
jest.mock('react-native-worklets', () => ({
  runOnUI: jest.fn((fn) => fn),
  runOnJS: jest.fn((fn) => fn),
  createWorklet: jest.fn((fn) => fn),
}));

// Mock I18nManager - use the correct path
jest.mock('react-native', () => {
  const RN = jest.requireActual('react-native');
  return {
    ...RN,
    I18nManager: {
      isRTL: false,
      forceRTL: jest.fn(),
      allowRTL: jest.fn(),
    },
    Platform: {
      OS: 'ios',
      select: jest.fn((obj) => obj.ios),
    },
    Alert: {
      alert: jest.fn(),
    },
    BackHandler: {
      exitApp: jest.fn(),
    },
  };
});

// Mock console methods to reduce noise in tests
global.console = {
  ...console,
  warn: jest.fn(),
  error: jest.fn(),
  log: jest.fn(),
};
