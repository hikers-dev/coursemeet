import styled from 'styled-components/native';

import {usePostInputStore} from '@src/store/usePostInputStore';
import GlobalColor from '../../../GlobalColor';

export default function ContentInput() {
  const content = usePostInputStore(state => state.content);
  const setContent = usePostInputStore(state => state.setContent);
  return (
    <ContentContainer>
      <InputContent
        placeholder="ex) 산책길은 평탄한 편. 포장마차 줄이 엄청 길다."
        placeholderTextColor={GlobalColor.GrayScale[50]}
        multiline={true}
        value={content}
        onChangeText={text => {
          setContent(text);
        }}
      />
    </ContentContainer>
  );
}

const ContentContainer = styled.View`
  /* height: 50px; */
  padding: 12px;
  border-radius: 4px;
  background-color: #f6f6f8;
`;
const InputContent = styled.TextInput`
  padding-bottom: 40px;
  text-align-vertical: top;
  color: ${GlobalColor.GrayScale[125]};
  font-family: 'Pretendard-Regular';
  font-size: 14px;
  font-weight: 400;
`;
