import { combineReducers } from '@reduxjs/toolkit';
import counterReducer from './slices/counterSlice';
import userReducer from './slices/userSlice';
import slice5Reducer from './slices/Slice5/Slice5'; // ← без .ts і без абсолютного шляху

const rootReducer = combineReducers({
  counter: counterReducer,
  user: userReducer,
  slice5: slice5Reducer,
});

export default rootReducer;