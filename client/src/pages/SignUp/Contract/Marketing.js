import styled from 'styled-components/native';

import {Text4Regular, Text5Medium} from '../../../components/FontText';

import Template from './Template';

export default function Marketing() {
  return (
    <Template
      title={'마케팅 정보 수신 동의서'}
      content={
        <>
          <Text>
            코스밋 마케팅 정보 수신 동의서 주식회사 하이커스(이하 “회사”)는
            『개인정보 보호법』 제15조, 제22조 및 『정보통신망 이용촉진 및
            정보보호 등에 관한 법률』 제50조 등에 따라 이용자의 명시적인 동의를
            받아 마케팅 목적의 정보를 전달합니다.
          </Text>
          <Title2>제1조 (수집 및 이용 목적)</Title2>
          <Text>
            회사는 아래의 목적을 위해 마케팅 정보를 제공합니다. * 서비스 관련
            소식 및 업데이트 안내 * 제휴된 이벤트, 할인 혜택, 프로모션 안내 *
            신규 출시 및 피드백 요청
          </Text>
          <Title2>제2조 (수집 항목)</Title2>
          <Text>
            회사는 마케팅 정보 전달을 위해 아래의 정보를 수집할 수 있습니다: *
            닉네임 또는 이름 * 이메일 주소 * 푸시 알림용 기기 식별자 (푸시 토큰)
            * 소셜 로그인 플랫폼 정보 (카카오, 네이버 등에서 제공하는 식별자) ※
            수신 방법: 이메일, 앱 푸시 알림, SNS 메시지(카카오톡 채널 등)
          </Text>
          <Title2>제3조 (보유 및 이용기간)</Title2>
          <Text>
            * 동의일로부터 회원 탈퇴 또는 수신 거부 요청 시까지 보관 및
            이용합니다. * 수신 거부는 언제든지 설정 메뉴 또는 고객센터를 통해
            철회 가능합니다.
          </Text>
          <Title2>제4조 (동의를 거부할 권리 및 불이익)</Title2>
          <Text>
            * 이용자는 마케팅 정보 수신에 동의하지 않을 권리가 있으며, 동의하지
            않더라도 서비스 이용에 제한은 없습니다. * 단, 혜택 정보 및 각종
            이벤트 안내 수신이 제한될 수 있습니다.
          </Text>
          <Title2>제5조 (수신 동의 철회 방법)</Title2>
          <Text>
            * 설정 {'>'} 알림 {'>'} 마케팅 수신 설정 메뉴를 통해 언제든지 수신을
            철회하실 수 있습니다. * 또는 고객센터
            이메일([aden112@naver.com])로도 철회를 요청하실 수 있습니다.
          </Text>
        </>
      }
    />
  );
}

const Title1 = styled(Text5Medium)`
  font-size: 18px;
  color: black;
`;
const Title2 = styled(Text5Medium)`
  font-size: 15px;
  color: black;
`;
const Text = styled(Text4Regular)`
  font-size: 15px;
  color: black;
`;
