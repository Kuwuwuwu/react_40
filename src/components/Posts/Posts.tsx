import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks/useTypedHooks';

const Posts = () => {
  const dispatch = useAppDispatch();
  const { posts, loading, error } = useAppSelector(state => state.posts);

  useEffect(() => {
    dispatch({ type: 'posts/fetchPostsSaga' });
  }, [dispatch]);

  if (loading) return <p>Завантаження...</p>;
  if (error) return <p>Помилка: {error}</p>;

  return (
    <div>
      <h2>Список постів</h2>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <strong>{post.title}</strong>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Posts;