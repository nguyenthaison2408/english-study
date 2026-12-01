import { vi } from 'vitest';
import { useContext } from 'react';
import { act, renderHook } from '@testing-library/react';
import { PostContext, PostProvider } from './PostContext';
import { useAuth } from '../hooks/useAuth';
import postService from '../services/post.service';
vi.mock('../hooks/useAuth');
vi.mock('../services/post.service');

test('like, unlike and comment updates retain the existing post content', async () => {
  useAuth.mockReturnValue({user: {userId: 'student'}, isAuthenticated: true});
  postService.getAllPosts.mockResolvedValue([{_id: 'post', title: 'Keep this title', user: 'author', like: [], comments: []}]);
  postService.likePost.mockResolvedValue([{user: 'student'}]);
  postService.unlikePost.mockResolvedValue([]);
  postService.commentPost.mockResolvedValue([{content: 'A comment'}]);
  const {result} = renderHook(() => useContext(PostContext), {wrapper: PostProvider});
  await act(async () => {await result.current.getAllPosts();});
  await act(async () => {await result.current.likePost('post');});
  expect(result.current.posts[0].title).toBe('Keep this title');
  expect(result.current.posts[0].like).toEqual([{user: 'student'}]);
  await act(async () => {await result.current.likePost('post');});
  expect(postService.unlikePost).toHaveBeenCalledWith('post');
  expect(result.current.posts[0].like).toEqual([]);
  await act(async () => {await result.current.commentPost('post', 'A comment');});
  expect(result.current.posts[0].comments).toEqual([{content: 'A comment'}]);
  expect(result.current.posts[0].title).toBe('Keep this title');
});
