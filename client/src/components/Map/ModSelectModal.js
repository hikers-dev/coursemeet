import {useCallback, useEffect} from 'react';
import {BackHandler, Pressable} from 'react-native';
import styled from 'styled-components/native';
import {
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetView,
} from '@gorhom/bottom-sheet';

import {useMapContext} from '../../contexts/MapContext';
import GlobalColor from '../../GlobalColor';
import {Text7Bold} from '../../components/FontText';
import {useFocusEffect} from '@react-navigation/native';

// TODO: 모달이 Navigation보다 앞으로 오게 (덮이게)
// TODO: 배경 회색 자연스레 바뀌게

export default function ModSelectModal() {
  const {getMode, setModeIdx, tempModeIdx, setTempModeIdx, modeSelectRef} =
    useMapContext();

  // 뒤로가기 버튼으로 모달 닫기
  useFocusEffect(
    // 해당화면 == 지도 화면 전체를 말함. 모달이 열리지 않은 상태도 포함
    useCallback(() => {
      const backAction = () => {
        modeSelectRef.current?.dismiss();
        // return true;
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction,
      );

      return () => {
        backHandler.remove();
      };
    }, []),
  );

  return (
    <BottomSheetModalProvider>
      <ModeSelect
        ref={modeSelectRef}
        handleIndicatorStyle={{
          backgroundColor: GlobalColor.GrayScale[50],
        }}
        enableOverDrag={false}
        enablePanDownToClose={false}
        backdropComponent={props => (
          <Pressable
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.4)',
            }}
            onPress={() => modeSelectRef.current?.dismiss()}
          />
        )}
        enableBackdropDismiss={true}>
        <ModeSelectView>
          <TitleText>운동 종류 선택</TitleText>

          {[0, 1, 2, 3].map(idx => (
            <ModeSelectItem
              key={idx}
              style={{
                backgroundColor:
                  idx === tempModeIdx
                    ? GlobalColor.Main[70]
                    : GlobalColor.white,
              }}
              onPressIn={() => setTempModeIdx(idx)}
              onPressOut={() => setTempModeIdx(-1)}
              onPress={() => {
                modeSelectRef.current?.dismiss();
                setModeIdx(idx);
              }}>
              {getMode(idx, idx !== tempModeIdx).icon}
              <ModeSelectItemText
                style={{
                  color:
                    idx === tempModeIdx
                      ? GlobalColor.white
                      : GlobalColor.Main[70],
                }}>
                {getMode(idx, idx === tempModeIdx).name}
              </ModeSelectItemText>
            </ModeSelectItem>
          ))}
        </ModeSelectView>
      </ModeSelect>
    </BottomSheetModalProvider>
  );
}

const ModeSelect = styled(BottomSheetModal)``;
const ModeSelectView = styled(BottomSheetView)`
  flex: 1;
  padding: 8px;
  align-items: center;
  gap: 10px;
`;

const TitleText = styled(Text7Bold)`
  font-size: 18px;
  color: ${GlobalColor.GrayScale[110]};
`;

const ModeSelectItem = styled.Pressable`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 9px;
  gap: 8px;
`;

const ModeSelectItemText = styled(Text7Bold)`
  font-size: 16px;
`;
