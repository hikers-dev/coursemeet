import {useMutation} from '@tanstack/react-query';
import {postActivitiyWithPost} from '../api/DatabaseApiController';

export const usePostActivitiyWithPost = () => {
  return useMutation({
    mutationFn: postActivitiyWithPost,
  });
};
