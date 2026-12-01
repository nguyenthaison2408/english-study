import { vi } from 'vitest';
import axios from '../utils/axios.config';
import { postCreateNewQuiz, putUpdateQuiz } from './quizService';
vi.mock('../utils/axios.config', () => ({default:{post:vi.fn(),put:vi.fn()}}));

test.each([3,4,5,6,7,0])('editing the duration sends a numeric value for Part %s',async part=>{
  const input={title:'Exam',part,timeLimit:'45',questions:[]};
  await postCreateNewQuiz(input);
  expect(axios.post).toHaveBeenLastCalledWith('/quizzes',{...input,timeLimit:45});
  await putUpdateQuiz('exam-id',input);
  expect(axios.put).toHaveBeenLastCalledWith('/quizzes/exam-id',{...input,timeLimit:45});
  expect(input.timeLimit).toBe('45');
});
