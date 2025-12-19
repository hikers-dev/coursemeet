import {Fragment} from 'react';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {Pressable} from 'react-native';
import styled from 'styled-components/native';

import GlobalColor from '@src/constants/globalColor';
import {Text7Bold} from './FontText';
import Icons from '@assets/svg';

/**
 * 제목 컴포넌트
 */
export default function Title({
  goBack = true,
  title,
  buttons = null,
}: {
  goBack: boolean;
  title: string | JSX.Element;
  buttons?: React.ReactNode[] | null;
}) {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  return (
    <TitleContainer style={{marginTop: insets.top}}>
      <Left>
        {goBack && (
          <Pressable onPress={() => navigation.goBack()}>
            <Icons.ArrowIcon size={20} color={'black'} rotate={90} />
          </Pressable>
        )}
        {typeof title == 'string' ? <TitleText>{title}</TitleText> : title}
      </Left>
      <Right>
        {buttons &&
          // Fragment == <></>
          buttons.map((item, index) => <Fragment key={index}>{item}</Fragment>)}
      </Right>
    </TitleContainer>
  );
}

const TitleContainer = styled.View`
  padding: 20px 16px 12px 16px;
  /* border-bottom-color: #f2f4f6; */
  /* border-bottom-width: 1px; */
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

const Left = styled.View`
  flex: 1;
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

const Right = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
`;

const TitleText = styled(Text7Bold)`
  font-size: 20px;
  color: ${GlobalColor.GRAY[130]};
`;
