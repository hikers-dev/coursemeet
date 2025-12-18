import React from 'react';
import {Text, TextProps} from 'react-native';

const CustomText = ({style, ...props}: TextProps) => (
  <Text style={[{fontStyle: 'normal'}, style]} {...props} />
);

export const Text1Thin = ({style, ...props}: TextProps) => (
  <CustomText
    style={[{fontFamily: 'Pretendard-Thin', fontWeight: 100}, style]}
    {...props}
  />
);

export const Text2ExtraLight = ({style, ...props}: TextProps) => (
  <CustomText
    style={[
      {
        fontFamily: 'Pretendard-ExtraLight',
        fontWeight: 200,
      },
      style,
    ]}
    {...props}
  />
);

export const Text3Light = ({style, ...props}: TextProps) => (
  <CustomText
    style={[{fontFamily: 'Pretendard-Light', fontWeight: 300}, style]}
    {...props}
  />
);

export const Text4Regular = ({style, ...props}: TextProps) => (
  <CustomText
    style={[{fontFamily: 'Pretendard-Regular', fontWeight: 400}, style]}
    {...props}
  />
);

export const Text5Medium = ({style, ...props}: TextProps) => (
  <CustomText
    style={[{fontFamily: 'Pretendard-Medium', fontWeight: 500}, style]}
    {...props}
  />
);

export const Text6SemiBold = ({style, ...props}: TextProps) => (
  <CustomText
    style={[{fontFamily: 'Pretendard-SemiBold', fontWeight: 600}, style]}
    {...props}
  />
);

export const Text7Bold = ({style, ...props}: TextProps) => (
  <CustomText
    style={[{fontFamily: 'Pretendard-Bold', fontWeight: 700}, style]}
    {...props}
  />
);

export const Text8ExtraBold = ({style, ...props}: TextProps) => (
  <CustomText
    style={[
      {
        fontFamily: 'Pretendard-ExtraBold',
        fontWeight: 800,
      },
      style,
    ]}
    {...props}
  />
);

export const Text9Black = ({style, ...props}: TextProps) => (
  <CustomText
    style={[{fontFamily: 'Pretendard-Black', fontWeight: 900}, style]}
    {...props}
  />
);
