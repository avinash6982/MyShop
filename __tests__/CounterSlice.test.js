import counterReducer, {
  increment,
  decrement,
  incrementByAmount,
  reset,
} from '../src/store/slices/counterSlice';

describe('counter slice', () => {
  const initialState = {
    value: 0,
  };

  test('should return the initial state', () => {
    expect(counterReducer(undefined, { type: 'unknown' })).toEqual({
      value: 0,
    });
  });

  test('should handle increment', () => {
    const actual = counterReducer(initialState, increment());
    expect(actual.value).toEqual(1);
  });

  test('should handle decrement', () => {
    const actual = counterReducer(initialState, decrement());
    expect(actual.value).toEqual(-1);
  });

  test('should handle incrementByAmount', () => {
    const actual = counterReducer(initialState, incrementByAmount(2));
    expect(actual.value).toEqual(2);
  });

  test('should handle reset', () => {
    const previousState = { value: 10 };
    const actual = counterReducer(previousState, reset());
    expect(actual.value).toEqual(0);
  });
});
