import {useMutation} from '@tanstack/react-query';
import {postActivitiyWithPost} from '../api/databaseApiController';

export const usePostActivitiyWithPost = () => {
  return useMutation({
    mutationFn: postActivitiyWithPost,
  });
};
