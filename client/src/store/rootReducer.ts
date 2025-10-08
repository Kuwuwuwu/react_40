import { combineReducers } from '@reduxjs/toolkit';
import counterReducer from './slices/counterSlice';
import postReducer from './slices/postSlice';
import userReducer from './slices/userSlice';

const rootReducer = combineReducers({
  counter: counterReducer,
  posts: postReducer,
  user: userReducer,
});

export default rootReducer;