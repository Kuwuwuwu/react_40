import { call, put, takeLatest } from 'redux-saga/effects';
import axios from 'axios';
import { setPosts, setLoading, setError } from '../slices/postSlice';
import { Post } from '../slices/postSlice'; // або окремий тип

function* fetchPostsSaga() {
  try {
    yield put(setLoading(true));

    const response: { data: Post[] } = yield call(() =>
      axios.get('https://jsonplaceholder.typicode.com/posts')
    );

    yield put(setPosts(response.data));
  } catch (error: any) {
    yield put(setError(error.message || 'Помилка запиту'));
  } finally {
    yield put(setLoading(false));
  }
}

export function* watchFetchPosts() {
  yield takeLatest('posts/fetchPostsSaga', fetchPostsSaga);
}
