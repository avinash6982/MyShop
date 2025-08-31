// Web-compatible reanimated mock
export const useSharedValue = (initialValue: any) => {
    return { value: initialValue };
  };
  
  export const useAnimatedStyle = (styleFactory: () => any) => {
    return styleFactory();
  };
  
  export const withSpring = (value: any) => value;
  export const withTiming = (value: any) => value;
  export const withRepeat = (value: any) => value;
  export const withSequence = (...values: any[]) => values[values.length - 1];
  export const withDelay = (delay: number, value: any) => value;
  
  export const runOnJS = (fn: Function) => fn;
  export const runOnUI = (fn: Function) => fn;
  
  export const interpolate = (value: number, input: number[], output: number[]) => {
    if (value <= input[0]) return output[0];
    if (value >= input[input.length - 1]) return output[output.length - 1];
    
    for (let i = 0; i < input.length - 1; i++) {
      if (value >= input[i] && value <= input[i + 1]) {
        const ratio = (value - input[i]) / (input[i + 1] - input[i]);
        return output[i] + ratio * (output[i + 1] - output[i]);
      }
    }
    return output[0];
  };
  
  // Add missing interpolateColor function
  export const interpolateColor = (value: number, input: number[], output: string[]) => {
    if (value <= input[0]) return output[0];
    if (value >= input[input.length - 1]) return output[output.length - 1];
    
    for (let i = 0; i < input.length - 1; i++) {
      if (value >= input[i] && value <= input[i + 1]) {
        const ratio = (value - input[i]) / (input[i + 1] - input[i]);
        // For colors, we'll return the closest color instead of interpolation
        return ratio < 0.5 ? output[i] : output[i + 1];
      }
    }
    return output[0];
  };
  
  export const Extrapolate = {
    CLAMP: 'clamp',
    EXTEND: 'extend',
    IDENTITY: 'identity',
  };
  
  export const Easing = {
    linear: (t: number) => t,
    ease: (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
    quad: (t: number) => t * t,
    cubic: (t: number) => t * t * t,
    elastic: (bounciness = 1) => (t: number) => {
      const p = bounciness * 0.3;
      return Math.pow(2, -10 * t) * Math.sin((t - p / 4) * (2 * Math.PI) / p) + 1;
    },
  };
  
  export const cancelAnimation = () => {};
  export const measure = () => ({ x: 0, y: 0, width: 0, height: 0, pageX: 0, pageY: 0 });
  
  // Add more missing functions that might be used
  export const useDerivedValue = (fn: () => any) => fn();
  export const useAnimatedReaction = (deps: any[], fn: Function) => {};
  export const useAnimatedProps = (props: any) => props;
  export const useAnimatedScrollHandler = (handler: any) => handler;
  export const useAnimatedGestureHandler = (handler: any) => handler;
  export const useAnimatedRef = () => ({ current: null });
  export const useAnimatedScrollView = () => ({});
  
  export default {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withTiming,
    withRepeat,
    withSequence,
    withDelay,
    runOnJS,
    runOnUI,
    interpolate,
    interpolateColor,
    Extrapolate,
    Easing,
    cancelAnimation,
    measure,
    useDerivedValue,
    useAnimatedReaction,
    useAnimatedProps,
    useAnimatedScrollHandler,
    useAnimatedGestureHandler,
    useAnimatedRef,
    useAnimatedScrollView,
  };