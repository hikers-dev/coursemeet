interface PostDataType {
  postId: number;
  title: string;
  nickname: string;
  userId: number;
  createdAt: string;
  route: string;
  commentCount: number;
}

interface SinglePostResponseType extends PostDataType {
  content: string;
  exerciseType: string;
  exerciseDate: string;
  exerciseDistance: number;
  exerciseSpeed: number;
  exerciseDuration: number;
  exerciseCalories: number;
  exerciseAltitude: number;
}

interface FeedResponseType {
  totalElements: number;
  totalPages: number;
  size: number;
  content: PostDataType[];
  number: number;
  sort: {
    empty: boolean;
    sorted: boolean;
    unsorted: boolean;
  };
  numberOfElements: number;
  pageable: {
    offset: number;
    sort: {
      empty: boolean;
      sorted: boolean;
      unsorted: boolean;
    };
    paged: boolean;
    pageNumber: number;
    pageSize: number;
    unpaged: boolean;
  };
  first: boolean;
  last: boolean;
  empty: boolean;
}
