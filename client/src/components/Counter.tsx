import { useAppDispatch, useAppSelector } from '../store/hooks/useTypedHooks';
import { increment, decrement } from '../store/slices/counterSlice';

const Counter = () => {
  const value = useAppSelector(state => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div>
      <p>{value}</p>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
};