# CourseMeet API 문서

> **📖 전체 프로젝트 가이드**: [PROJECT_GUIDE.md](./PROJECT_GUIDE.md) - 개발자를 위한 종합 가이드

## 📋 개요
CourseMeet 애플리케이션의 백엔드 API 문서입니다. React Native 개발자가 API를 사용할 수 있도록 상세한 정보를 제공합니다.

## 🔗 기본 정보
- **Base URL**: `http://localhost:8080`
- **API Prefix**: `/api`
- **Content-Type**: `application/json`
- **인증 방식**: JWT Bearer Token
- **개발 환경**: React Native

## 📦 필요한 패키지
```bash
npm install axios @react-native-async-storage/async-storage
# 또는
yarn add axios @react-native-async-storage/async-storage
```

## 🔐 인증 (Authentication)

### JWT 토큰 구조
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiJ9..."
}
```

### 토큰 저장 (AsyncStorage)
```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

// 토큰 저장
const saveTokens = async (accessToken, refreshToken) => {
  try {
    await AsyncStorage.setItem('accessToken', accessToken);
    await AsyncStorage.setItem('refreshToken', refreshToken);
  } catch (error) {
    console.error('토큰 저장 실패:', error);
  }
};

// 토큰 불러오기
const getTokens = async () => {
  try {
    const accessToken = await AsyncStorage.getItem('accessToken');
    const refreshToken = await AsyncStorage.getItem('refreshToken');
    return { accessToken, refreshToken };
  } catch (error) {
    console.error('토큰 불러오기 실패:', error);
    return { accessToken: null, refreshToken: null };
  }
};

// 토큰 삭제
const removeTokens = async () => {
  try {
    await AsyncStorage.removeItem('accessToken');
    await AsyncStorage.removeItem('refreshToken');
  } catch (error) {
    console.error('토큰 삭제 실패:', error);
  }
};
```

### Axios 설정
```javascript
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Axios 인스턴스 생성
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청 인터셉터 (토큰 자동 추가)
api.interceptors.request.use(
  async (config) => {
    const accessToken = await AsyncStorage.getItem('accessToken');
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 응답 인터셉터 (토큰 갱신 자동 처리)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = await AsyncStorage.getItem('refreshToken');
        const response = await axios.post('http://localhost:8080/api/auth/refresh', {
          refreshToken: refreshToken
        });
        
        const { accessToken, refreshToken: newRefreshToken } = response.data.data;
        await saveTokens(accessToken, newRefreshToken);
        
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        await removeTokens();
        // 로그인 화면으로 이동
        // navigation.navigate('Login');
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;
```

---

## 🔐 인증 관련 API

### 1. 카카오 로그인 1단계 (기본 정보 저장)
**POST** `/api/auth/kakao`

카카오에서 받은 액세스 토큰으로 기본 사용자 정보를 저장합니다.

#### Request Body
```json
{
  "accessToken": "kakao_access_token_from_frontend"
}
```

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "카카오 기본 정보가 저장되었습니다. 추가 정보를 입력해주세요.",
  "data": null
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.post('/auth/kakao', {
  accessToken: kakaoAccessToken
});

// 또는 React Native fetch 사용
const response = await fetch('http://localhost:8080/api/auth/kakao', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    accessToken: kakaoAccessToken
  })
});
const result = await response.json();
```

---

### 2. 카카오 회원가입 (추가 정보 입력)
**POST** `/api/auth/kakao/signup`

카카오 로그인 1단계 후 추가 정보를 입력하여 회원가입을 완료합니다.

#### Request Body

**필수 필드:**
- `email` (string): 사용자 이메일 (유효한 이메일 형식)
- `name` (string): 사용자 닉네임 (2~20자, 한글/영문/숫자만)

**선택 필드:**
- `birth` (string): 생년월일 (YYYY-MM-DD 형식, 과거 날짜만 가능)
- `height` (number): 키 (cm, 50.0~250.0)
- `weight` (number): 몸무게 (kg, 20.0~300.0)
- `gender` (string): 성별 ("남성" 또는 "여성")

```json
{
  "email": "user@example.com",
  "name": "운동러버",
  "birth": "2000-01-01",
  "height": 170.0,
  "weight": 65.0,
  "gender": "남성"
}
```

**최소 요청 예시 (필수 필드만):**
```json
{
  "email": "user@example.com",
  "name": "운동러버"
}
```

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "회원가입이 완료되었습니다.",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiJ9...",
    "email": "user@example.com",
    "nickname": "운동러버"
  }
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.post('/auth/kakao/signup', {
  email: userEmail,
  name: userName,
  birth: "2000-01-01",  // 선택
  height: 170.0,        // 선택
  weight: 65.0,         // 선택
  gender: "남성"        // 선택
});

// 토큰 저장
await saveTokens(response.data.data.accessToken, response.data.data.refreshToken);

// 또는 React Native fetch 사용
const response = await fetch('http://localhost:8080/api/auth/kakao/signup', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    email: userEmail,
    name: userName,
    birth: "2000-01-01",
    height: 170.0,
    weight: 65.0,
    gender: "남성"
  })
});
const result = await response.json();
await saveTokens(result.data.accessToken, result.data.refreshToken);
```

#### 주의사항
- 선택 필드를 전달하지 않아도 회원가입은 정상적으로 완료됩니다.
- 선택 필드를 전달할 경우, 반드시 validation 규칙을 만족해야 합니다.
  - `birth`: 과거 날짜만 가능
  - `height`: 50.0~250.0 사이
  - `weight`: 20.0~300.0 사이
  - `gender`: "남성" 또는 "여성"만 가능

---

### 3. 카카오 로그인 (기존 회원)
**POST** `/api/auth/kakao/login`

기존 회원의 카카오 로그인을 처리합니다.

#### Request Body
```json
{
  "email": "user@example.com",
  "accessToken": "kakao_access_token_from_frontend"
}
```

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "로그인이 완료되었습니다.",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiJ9..."
  }
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.post('/auth/kakao/login', {
  email: userEmail,
  accessToken: kakaoAccessToken
});

// 토큰 저장
await saveTokens(response.data.data.accessToken, response.data.data.refreshToken);

// 또는 React Native fetch 사용
const response = await fetch('http://localhost:8080/api/auth/kakao/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    email: userEmail,
    accessToken: kakaoAccessToken
  })
});
const result = await response.json();
await saveTokens(result.data.accessToken, result.data.refreshToken);
```

---

### 4. 토큰 갱신
**POST** `/api/auth/refresh`

액세스 토큰이 만료되었을 때 리프레시 토큰을 사용하여 새로운 액세스 토큰을 발급받습니다.

#### Request Body
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiJ9..."
}
```

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "토큰이 갱신되었습니다.",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiJ9..."
  }
}
```

#### 사용 예시
```javascript
// Axios 사용 (자동으로 처리됨 - 인터셉터에서)
const response = await api.post('/auth/refresh', {
  refreshToken: storedRefreshToken
});

// 또는 수동으로 처리
const response = await axios.post('http://localhost:8080/api/auth/refresh', {
  refreshToken: storedRefreshToken
});
await saveTokens(response.data.data.accessToken, response.data.data.refreshToken);
```

---

### 5. 로그아웃
**POST** `/api/auth/logout`

사용자를 로그아웃시킵니다.

#### Headers
```
Authorization: Bearer {accessToken}
```

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "로그아웃 성공"
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.post('/auth/logout');

// 또는 React Native fetch 사용
const { accessToken } = await getTokens();
const response = await fetch('http://localhost:8080/api/auth/logout', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${accessToken}`
  }
});

// 로그아웃 후 토큰 삭제
await removeTokens();
```

---

### 6. 회원 탈퇴
**DELETE** `/api/auth/withdraw`

사용자 계정을 영구적으로 삭제합니다.

#### Headers
```
Authorization: Bearer {accessToken}
```

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "회원 탈퇴가 완료되었습니다."
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.delete('/auth/withdraw');

// 또는 React Native fetch 사용
const { accessToken } = await getTokens();
const response = await fetch('http://localhost:8080/api/auth/withdraw', {
  method: 'DELETE',
  headers: {
    'Authorization': `Bearer ${accessToken}`
  }
});

// 회원 탈퇴 후 토큰 삭제
await removeTokens();
```

---

### 7. 닉네임 중복 체크
**POST** `/api/auth/check-nickname`

회원가입 시 닉네임의 사용 가능 여부를 확인합니다.

#### Request Body
```json
{
  "nickname": "사용자닉네임"
}
```

#### Response (200 OK) - 사용 가능한 경우
```json
{
  "timestamp": "2025-08-14T09:48:54.670335",
  "success": true,
  "data": {
    "nickname": "새로운사용자",
    "available": true,
    "message": "사용 가능한 닉네임입니다."
  }
}
```

#### Response (200 OK) - 사용 불가능한 경우
```json
{
  "timestamp": "2025-08-14T09:49:21.7883682",
  "success": true,
  "data": {
    "nickname": "김철수",
    "available": false,
    "message": "이미 사용 중인 닉네임입니다."
  }
}
```

#### Response (400 Bad Request) - 유효성 검증 실패
```json
{
  "timestamp": "2025-08-14T09:50:00.000000",
  "success": false,
  "message": "입력 데이터가 유효하지 않습니다.",
  "errors": {
    "nickname": "닉네임은 2~20자 사이여야 합니다"
  }
}
```

#### 사용 예시
```javascript
// Axios 사용
const checkNickname = async (nickname) => {
  try {
    const response = await api.post('/auth/check-nickname', {
      nickname: nickname
    });
    
    const { available, message } = response.data.data;
    return { available, message };
  } catch (error) {
    console.error('닉네임 체크 오류:', error);
    return { available: false, message: '닉네임 확인 중 오류가 발생했습니다.' };
  }
};

// 사용 예시
const result = await checkNickname('새로운사용자');
if (result.available) {
  console.log('사용 가능한 닉네임입니다.');
} else {
  console.log(result.message);
}

// 또는 React Native fetch 사용
const checkNicknameWithFetch = async (nickname) => {
  try {
    const response = await fetch('http://localhost:8080/api/auth/check-nickname', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        nickname: nickname
      })
    });
    
    const result = await response.json();
    if (result.success) {
      return result.data;
    } else {
      return { available: false, message: result.message };
    }
  } catch (error) {
    console.error('닉네임 체크 오류:', error);
    return { available: false, message: '네트워크 오류가 발생했습니다.' };
  }
};
```

#### React Native 컴포넌트 예시
```javascript
import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, Alert } from 'react-native';

const NicknameCheckComponent = () => {
  const [nickname, setNickname] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [checkResult, setCheckResult] = useState(null);

  const handleCheckNickname = async () => {
    if (nickname.length < 2) {
      Alert.alert('알림', '닉네임은 2자 이상 입력해주세요.');
      return;
    }

    setIsChecking(true);
    try {
      const result = await checkNickname(nickname);
      setCheckResult(result);
      
      if (result.available) {
        Alert.alert('확인', '사용 가능한 닉네임입니다.');
      } else {
        Alert.alert('알림', result.message);
      }
    } catch (error) {
      Alert.alert('오류', '닉네임 확인 중 오류가 발생했습니다.');
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 10,
          marginBottom: 10,
          borderRadius: 5
        }}
        placeholder="닉네임을 입력하세요 (2-20자)"
        value={nickname}
        onChangeText={setNickname}
        maxLength={20}
      />
      
      <TouchableOpacity
        style={{
          backgroundColor: '#007AFF',
          padding: 15,
          borderRadius: 5,
          alignItems: 'center'
        }}
        onPress={handleCheckNickname}
        disabled={isChecking}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>
          {isChecking ? '확인 중...' : '닉네임 중복 확인'}
        </Text>
      </TouchableOpacity>
      
      {checkResult && (
        <Text style={{
          marginTop: 10,
          color: checkResult.available ? 'green' : 'red'
        }}>
          {checkResult.message}
        </Text>
      )}
    </View>
  );
};
```

---

## 🏃‍♂️ 코스 관련 API

### 1. 코스 목록 조회
**GET** `/api/courses`

모든 코스 목록을 조회합니다.

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "코스 목록을 성공적으로 조회했습니다.",
  "data": [
    {
      "id": 1,
      "name": "한강공원 러닝 코스",
      "type": "running",
      "distance": 5000.0,
      "altitude": 15.5,
      "description": "한강변을 따라가는 러닝 코스입니다.",
      "level": "medium",
      "routeGeoJson": "LINESTRING(126.961375 35.968716, 126.961620 35.968728)",
      "bboxGeoJson": "POLYGON((126.961375 35.968716, 126.961977 35.968720))",
      "createdAt": "2025-08-14T08:24:38.8573614"
    }
  ]
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.get('/courses');
const courses = response.data.data;

// 또는 React Native fetch 사용
const response = await fetch('http://localhost:8080/api/courses');
const result = await response.json();
const courses = result.data;
```

---

### 2. 특정 코스 조회
**GET** `/api/courses/{id}`

특정 코스의 상세 정보를 조회합니다.

#### Path Parameters
- `id`: 코스 ID (number)

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "코스를 성공적으로 조회했습니다.",
  "data": {
    "id": 1,
    "name": "한강공원 러닝 코스",
    "type": "running",
    "distance": 5000.0,
    "altitude": 15.5,
    "description": "한강변을 따라가는 러닝 코스입니다.",
    "level": "medium",
    "routeGeoJson": "LINESTRING(126.961375 35.968716, 126.961620 35.968728)",
    "bboxGeoJson": "POLYGON((126.961375 35.968716, 126.961977 35.968720))",
    "createdAt": "2025-08-14T08:24:38.8573614"
  }
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.get(`/courses/${courseId}`);
const course = response.data.data;

// 또는 React Native fetch 사용
const response = await fetch(`http://localhost:8080/api/courses/${courseId}`);
const result = await response.json();
const course = result.data;
```

---

### 3. 코스 댓글 조회
**GET** `/api/courses/{id}/comments`

특정 코스의 댓글 목록을 조회합니다.

#### Path Parameters
- `id`: 코스 ID (number)

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "코스 댓글을 성공적으로 조회했습니다.",
  "data": [
    {
      "id": 1,
      "content": "정말 좋은 코스네요!",
      "userName": "김철수",
      "createdAt": "2025-08-14T08:24:38.8573614"
    }
  ]
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.get(`/courses/${courseId}/comments`);
const comments = response.data.data;

// 또는 React Native fetch 사용
const response = await fetch(`http://localhost:8080/api/courses/${courseId}/comments`);
const result = await response.json();
const comments = result.data;
```

---

### 4. 코스 댓글 작성
**POST** `/api/courses/comments`

코스에 댓글을 작성합니다.

#### Headers
```
Authorization: Bearer {accessToken}
```

#### Request Body
```json
{
  "courseId": 1,
  "content": "정말 좋은 코스네요!"
}
```

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "댓글이 성공적으로 작성되었습니다."
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.post('/courses/comments', {
  courseId: courseId,
  content: commentContent
});

// 또는 React Native fetch 사용
const { accessToken } = await getTokens();
const response = await fetch('http://localhost:8080/api/courses/comments', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${accessToken}`
  },
  body: JSON.stringify({
    courseId: courseId,
    content: commentContent
  })
});
```

---

## 👥 사용자 관련 API

### 1. 사용자 목록 조회
**GET** `/api/users`

모든 사용자 목록을 조회합니다.

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "사용자 목록을 성공적으로 조회했습니다.",
  "data": [
    {
      "id": 1,
      "name": "김철수",
      "email": "kim@test.com",
      "createdAt": "2025-08-14T08:24:38.8573614"
    }
  ]
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.get('/users');
const users = response.data.data;

// 또는 React Native fetch 사용
const response = await fetch('http://localhost:8080/api/users');
const result = await response.json();
const users = result.data;
```

---

### 2. 특정 사용자 조회
**GET** `/api/users/{id}`

특정 사용자의 정보를 조회합니다.

#### Headers
```
Authorization: Bearer {accessToken}
```

#### Path Parameters
- `id`: 사용자 ID (number)

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "사용자 정보를 성공적으로 조회했습니다.",
  "data": {
    "id": 1,
    "name": "김철수",
    "email": "kim@test.com",
    "createdAt": "2025-08-14T08:24:38.8573614",
    "isOwnProfile": false
  }
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.get(`/users/${userId}`);
const user = response.data.data;

// 본인 프로필인지 확인
if (user.isOwnProfile) {
  console.log('본인 프로필입니다.');
} else {
  console.log('다른 사용자 프로필입니다.');
}

// 또는 React Native fetch 사용
const { accessToken } = await getTokens();
const response = await fetch(`http://localhost:8080/api/users/${userId}`, {
  headers: {
    'Authorization': `Bearer ${accessToken}`
  }
});
const result = await response.json();
const user = result.data;
```

#### React Native 컴포넌트 예시
```javascript
import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';

const UserProfileScreen = ({ route, navigation }) => {
  const { userId } = route.params;
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get(`/users/${userId}`);
        setUser(response.data.data);
      } catch (error) {
        Alert.alert('오류', '사용자 정보를 불러올 수 없습니다.');
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [userId]);

  if (loading) return <ActivityIndicator />;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>{user?.name}</Text>
      <Text style={{ color: '#666' }}>{user?.email}</Text>
      <Text>가입일: {new Date(user?.createdAt).toLocaleDateString()}</Text>
      
      {user?.isOwnProfile && (
        <TouchableOpacity
          style={{ backgroundColor: '#007AFF', padding: 15, marginTop: 20 }}
          onPress={() => navigation.navigate('EditProfile')}
        >
          <Text style={{ color: 'white', textAlign: 'center' }}>프로필 수정</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
```

---

## 📝 게시글 관련 API

### 1. 전체 게시글 목록 조회
**GET** `/api/posts`

모든 게시글 목록을 조회합니다.

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "게시글 목록을 성공적으로 조회했습니다.",
  "data": [
    {
      "id": 1,
      "title": "한강 러닝 후기",
      "content": "오늘 한강에서 러닝했는데 정말 좋았어요!",
      "userName": "김철수",
      "activityType": "RUNNING",
      "distance": 5000.0,
      "duration": 30,
      "createdAt": "2025-08-14T08:24:38.8573614"
    }
  ]
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.get('/posts');
const posts = response.data.data;

// 또는 React Native fetch 사용
const response = await fetch('http://localhost:8080/api/posts');
const result = await response.json();
const posts = result.data;
```

---

### 2. 사용자별 게시글 목록 조회
**GET** `/api/posts/user/{userId}`

특정 사용자의 게시글 목록을 조회합니다.

#### Path Parameters
- `userId`: 사용자 ID (number)

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "사용자 게시글을 성공적으로 조회했습니다.",
  "data": {
    "content": [
      {
        "id": 1,
        "title": "한강 러닝 후기",
        "content": "오늘 한강에서 러닝했는데 정말 좋았어요!",
        "userName": "김철수",
        "activityType": "RUNNING",
        "distance": 5000.0,
        "duration": 30,
        "createdAt": "2025-08-14T08:24:38.8573614"
      }
    ],
    "totalElements": 1,
    "totalPages": 1,
    "size": 10,
    "number": 0
  }
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.get(`/posts/user/${userId}`);
const userPosts = response.data.data;

// 또는 React Native fetch 사용
const response = await fetch(`http://localhost:8080/api/posts/user/${userId}`);
const result = await response.json();
const userPosts = result.data;
```

---

### 3. 운동 기록 + 게시글 작성
**POST** `/api/posts/with-activityPost`

운동 기록과 함께 게시글을 작성합니다.

#### Headers
```
Authorization: Bearer {accessToken}
```

#### Request Body
```json
{
  "title": "한강 러닝 후기",
  "content": "오늘 한강에서 러닝했는데 정말 좋았어요!",
  "activityType": "RUNNING",
  "startedAt": "2025-08-14T08:00:00",
  "duration": 30,
  "averageSpeed": 10.0,
  "distance": 5000.0,
  "calorie": 300,
  "routeWKT": "LINESTRING(126.961375 35.968716, 126.961620 35.968728)",
  "altitude": 15
}
```

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "운동 기록과 게시글이 성공적으로 저장되었습니다."
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.post('/posts/with-activityPost', {
  title: postTitle,
  content: postContent,
  activityType: activityType,
  startedAt: startedAt,
  duration: duration,
  averageSpeed: averageSpeed,
  distance: distance,
  calorie: calorie,
  routeWKT: routeWKT,
  altitude: altitude
});

// 또는 React Native fetch 사용
const { accessToken } = await getTokens();
const response = await fetch('http://localhost:8080/api/posts/with-activityPost', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${accessToken}`
  },
  body: JSON.stringify({
    title: postTitle,
    content: postContent,
    activityType: activityType,
    startedAt: startedAt,
    duration: duration,
    averageSpeed: averageSpeed,
    distance: distance,
    calorie: calorie,
    routeWKT: routeWKT,
    altitude: altitude
  })
});
```

---

### 4. 게시글 삭제
**DELETE** `/api/posts/{postId}`

게시글을 삭제합니다.

#### Headers
```
Authorization: Bearer {accessToken}
```

#### Path Parameters
- `postId`: 게시글 ID (number)

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "게시글이 삭제되었습니다."
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.delete(`/posts/${postId}`);

// 또는 React Native fetch 사용
const { accessToken } = await getTokens();
const response = await fetch(`http://localhost:8080/api/posts/${postId}`, {
  method: 'DELETE',
  headers: {
    'Authorization': `Bearer ${accessToken}`
  }
});
```

---

## 💬 댓글 관련 API

### 1. 특정 게시글의 댓글 목록 조회
**GET** `/api/comments/posts/{postId}`

특정 게시글의 댓글 목록을 조회합니다.

#### Path Parameters
- `postId`: 게시글 ID (number)

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "댓글 목록을 성공적으로 조회했습니다.",
  "data": [
    {
      "id": 1,
      "content": "정말 대단하네요!",
      "userName": "이영희",
      "createdAt": "2025-08-14T08:24:38.8573614"
    }
  ]
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.get(`/comments/posts/${postId}`);
const comments = response.data.data;

// 또는 React Native fetch 사용
const response = await fetch(`http://localhost:8080/api/comments/posts/${postId}`);
const result = await response.json();
const comments = result.data;
```

---

### 2. 댓글 작성
**POST** `/api/comments/posts/{postId}`

게시글에 댓글을 작성합니다.

#### Headers
```
Authorization: Bearer {accessToken}
```

#### Path Parameters
- `postId`: 게시글 ID (number)

#### Request Body
```json
{
  "content": "정말 대단하네요!"
}
```

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "댓글이 성공적으로 작성되었습니다."
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.post(`/comments/posts/${postId}`, {
  content: commentContent
});

// 또는 React Native fetch 사용
const { accessToken } = await getTokens();
const response = await fetch(`http://localhost:8080/api/comments/posts/${postId}`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${accessToken}`
  },
  body: JSON.stringify({
    content: commentContent
  })
});
```

---

### 3. 댓글 삭제
**DELETE** `/api/comments/{commentId}`

댓글을 삭제합니다.

#### Headers
```
Authorization: Bearer {accessToken}
```

#### Path Parameters
- `commentId`: 댓글 ID (number)

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "댓글이 삭제되었습니다."
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.delete(`/comments/${commentId}`);

// 또는 React Native fetch 사용
const { accessToken } = await getTokens();
const response = await fetch(`http://localhost:8080/api/comments/${commentId}`, {
  method: 'DELETE',
  headers: {
    'Authorization': `Bearer ${accessToken}`
  }
});
```

---

## 🏃‍♀️ 활동 로그 관련 API

### 1. 운동 기록 저장
**POST** `/api/activities`

운동 기록을 저장합니다.

#### Headers
```
Authorization: Bearer {accessToken}
```

#### Request Body
```json
{
  "activityType": "RUNNING",
  "startedAt": "2025-08-14T08:00:00",
  "duration": 30,
  "averageSpeed": 10.0,
  "distance": 5000.0,
  "calorie": 300,
  "routeGeoJson": "LINESTRING(126.961375 35.968716, 126.961620 35.968728)",
  "altitude": 15
}
```

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "운동 기록이 성공적으로 저장되었습니다.",
  "data": {
    "id": 1,
    "activityType": "RUNNING",
    "startedAt": "2025-08-14T08:00:00",
    "duration": 30,
    "averageSpeed": 10.0,
    "distance": 5000.0,
    "calorie": 300,
    "routeGeoJson": "LINESTRING(126.961375 35.968716, 126.961620 35.968728)",
    "altitude": 15
  }
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.post('/activities', {
  activityType: activityType,
  startedAt: startedAt,
  duration: duration,
  averageSpeed: averageSpeed,
  distance: distance,
  calorie: calorie,
  routeGeoJson: routeGeoJson,
  altitude: altitude
});

// 또는 React Native fetch 사용
const { accessToken } = await getTokens();
const response = await fetch('http://localhost:8080/api/activities', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${accessToken}`
  },
  body: JSON.stringify({
    activityType: activityType,
    startedAt: startedAt,
    duration: duration,
    averageSpeed: averageSpeed,
    distance: distance,
    calorie: calorie,
    routeGeoJson: routeGeoJson,
    altitude: altitude
  })
});
```

---

### 2. 특정 사용자의 운동 기록 조회
**GET** `/api/activities/user/{userId}/activity/{activityId}`

특정 사용자의 특정 운동 기록을 조회합니다.

#### Headers
```
Authorization: Bearer {accessToken}
```

#### Path Parameters
- `userId`: 사용자 ID (number)
- `activityId`: 운동 기록 ID (number)

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "운동 기록을 성공적으로 조회했습니다.",
  "data": {
    "id": 1,
    "activityType": "RUNNING",
    "startedAt": "2025-08-14T08:00:00",
    "duration": 30,
    "averageSpeed": 10.0,
    "distance": 5000.0,
    "calorie": 300,
    "routeGeoJson": "LINESTRING(126.961375 35.968716, 126.961620 35.968728)",
    "altitude": 15
  }
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.get(`/activities/user/${userId}/activity/${activityId}`);
const activity = response.data.data;

// 또는 React Native fetch 사용
const { accessToken } = await getTokens();
const response = await fetch(`http://localhost:8080/api/activities/user/${userId}/activity/${activityId}`, {
  headers: {
    'Authorization': `Bearer ${accessToken}`
  }
});
const result = await response.json();
const activity = result.data;
```

---

### 3. 주간 운동 리포트 조회
**GET** `/api/activities/weekly-report`

현재 사용자의 주간 운동 리포트를 조회합니다.

#### Headers
```
Authorization: Bearer {accessToken}
```

#### Response (200 OK)
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": true,
  "message": "주간 리포트를 성공적으로 조회했습니다.",
  "data": {
    "activityCount": 5,
    "totalDuration": 150,
    "totalDistance": 25000.0
  }
}
```

#### 사용 예시
```javascript
// Axios 사용
const response = await api.get('/activities/weekly-report');
const weeklyReport = response.data.data;

// 또는 React Native fetch 사용
const { accessToken } = await getTokens();
const response = await fetch('http://localhost:8080/api/activities/weekly-report', {
  headers: {
    'Authorization': `Bearer ${accessToken}`
  }
});
const result = await response.json();
const weeklyReport = result.data;
```

---

## 📋 API 목록 요약

### 🔐 인증 관련 API (7개)
1. **POST** `/api/auth/kakao` - 카카오 로그인 1단계 (기본 정보 저장)
2. **POST** `/api/auth/kakao/signup` - 카카오 회원가입 (추가 정보 입력)
3. **POST** `/api/auth/kakao/login` - 카카오 로그인 (기존 회원)
4. **POST** `/api/auth/refresh` - 토큰 갱신
5. **POST** `/api/auth/logout` - 로그아웃
6. **DELETE** `/api/auth/withdraw` - 회원 탈퇴
7. **POST** `/api/auth/check-nickname` - 닉네임 중복 체크

### 🏃‍♂️ 코스 관련 API (4개)
1. **GET** `/api/courses` - 코스 목록 조회
2. **GET** `/api/courses/{id}` - 특정 코스 조회
3. **GET** `/api/courses/{id}/comments` - 코스 댓글 조회
4. **POST** `/api/courses/comments` - 코스 댓글 작성

### 👥 사용자 관련 API (2개)
1. **GET** `/api/users` - 사용자 목록 조회
2. **GET** `/api/users/{id}` - 특정 사용자 조회

### 📝 게시글 관련 API (4개)
1. **GET** `/api/posts` - 전체 게시글 목록 조회
2. **GET** `/api/posts/user/{userId}` - 사용자별 게시글 목록 조회
3. **POST** `/api/posts/with-activityPost` - 운동 기록 + 게시글 작성
4. **DELETE** `/api/posts/{postId}` - 게시글 삭제

### 💬 댓글 관련 API (3개)
1. **GET** `/api/comments/posts/{postId}` - 특정 게시글의 댓글 목록 조회
2. **POST** `/api/comments/posts/{postId}` - 댓글 작성
3. **DELETE** `/api/comments/{commentId}` - 댓글 삭제

### 🏃‍♀️ 활동 로그 관련 API (3개)
1. **POST** `/api/activities` - 운동 기록 저장
2. **GET** `/api/activities/user/{userId}/activity/{activityId}` - 특정 사용자의 운동 기록 조회
3. **GET** `/api/activities/weekly-report` - 주간 운동 리포트 조회

**총 API 개수**: 23개 (구현됨: 23개, 미구현: 0개)

---

## 📊 데이터 타입

### 운동 타입 (ActivityType)
- `RUNNING`: 러닝
- `WALKING`: 걷기
- `CYCLING`: 자전거

### 코스 타입 (CourseType)
- `running`: 러닝
- `walking`: 걷기
- `hiking`: 등산
- `cycling`: 자전거

### 난이도 (Level)
- `easy`: 쉬움
- `medium`: 보통
- `hard`: 어려움

### 공간 데이터 형식
- **WKT (Well-Known Text)**: `LINESTRING(126.961375 35.968716, 126.961620 35.968728)`
- **SRID**: 4326 (WGS84 좌표계)

---

## ⚠️ 오류 처리

### 공통 오류 응답 형식
```json
{
  "timestamp": "2025-08-14T08:24:38.8573614",
  "success": false,
  "message": "오류 메시지",
  "errorCode": "ERROR_CODE"
}
```

### 주요 오류 코드
- `INVALID_TOKEN`: 유효하지 않은 토큰
- `UNAUTHORIZED`: 인증 필요
- `FORBIDDEN`: 권한 없음
- `NOT_FOUND`: 리소스를 찾을 수 없음
- `VALIDATION_ERROR`: 입력 데이터 검증 오류
- `INTERNAL_SERVER_ERROR`: 서버 내부 오류

### 오류 처리 예시
```javascript
// Axios 사용
try {
  const response = await api.get('/some-endpoint');
  const data = response.data.data;
  // 성공 처리
} catch (error) {
  if (error.response) {
    // 서버 응답이 있는 경우
    console.error('API 오류:', error.response.data.message);
    // 오류 처리 로직 (Alert, Toast 등)
  } else if (error.request) {
    // 요청은 보냈지만 응답이 없는 경우 (네트워크 오류)
    console.error('네트워크 오류:', error.request);
    // 네트워크 오류 처리
  } else {
    // 요청 설정 중 오류
    console.error('요청 오류:', error.message);
  }
}

// React Native fetch 사용
try {
  const response = await fetch('http://localhost:8080/api/some-endpoint');
  const result = await response.json();
  
  if (!result.success) {
    console.error('API 오류:', result.message);
    // 오류 처리 로직
  }
} catch (error) {
  console.error('네트워크 오류:', error);
  // 네트워크 오류 처리
}
```

---

## 🔄 토큰 갱신 처리

### 자동 토큰 갱신 예시
```javascript
// Axios 인터셉터에서 자동 처리 (위의 Axios 설정 참조)

// 수동 토큰 갱신 함수
const refreshTokenManually = async () => {
  try {
    const { refreshToken } = await getTokens();
    const response = await axios.post('http://localhost:8080/api/auth/refresh', {
      refreshToken: refreshToken
    });
    
    const { accessToken, refreshToken: newRefreshToken } = response.data.data;
    await saveTokens(accessToken, newRefreshToken);
    
    return { accessToken, refreshToken: newRefreshToken };
  } catch (error) {
    await removeTokens();
    // 로그인 화면으로 이동
    // navigation.navigate('Login');
    throw error;
  }
};

// React Native fetch 사용 시 수동 처리
async function apiCall(url, options = {}) {
  try {
    const { accessToken } = await getTokens();
    const response = await fetch(url, {
      ...options,
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        ...options.headers
      }
    });

    if (response.status === 401) {
      // 토큰 갱신 시도
      const { accessToken: newAccessToken } = await refreshTokenManually();
      
      // 원래 요청 재시도
      return await fetch(url, {
        ...options,
        headers: {
          'Authorization': `Bearer ${newAccessToken}`,
          ...options.headers
        }
      });
    }

    return response;
  } catch (error) {
    console.error('API 호출 오류:', error);
    throw error;
  }
}
```

---

## 📝 주의사항

1. **토큰 관리**: AsyncStorage를 사용하여 토큰을 안전하게 저장하세요.
2. **오류 처리**: 모든 API 호출에 try-catch 블록을 사용하여 오류를 처리하세요.
3. **데이터 검증**: 클라이언트에서도 입력 데이터를 검증하세요.
4. **네트워크 오류**: React Native의 네트워크 상태를 확인하고 적절한 오류 메시지를 표시하세요.
5. **로딩 상태**: ActivityIndicator나 다른 로딩 컴포넌트를 사용하여 API 호출 중 로딩 상태를 표시하세요.
6. **네트워크 상태 확인**: NetInfo를 사용하여 네트워크 연결 상태를 확인하세요.
7. **토큰 만료 처리**: 토큰이 만료되면 자동으로 갱신하거나 로그인 화면으로 이동하세요.
8. **메모리 관리**: 컴포넌트 언마운트 시 진행 중인 API 호출을 취소하세요.

### React Native 특화 팁
```javascript
import NetInfo from '@react-native-community/netinfo';

// 네트워크 상태 확인
const checkNetworkStatus = async () => {
  const state = await NetInfo.fetch();
  if (!state.isConnected) {
    Alert.alert('네트워크 오류', '인터넷 연결을 확인해주세요.');
    return false;
  }
  return true;
};

// API 호출 전 네트워크 상태 확인
const callAPI = async () => {
  if (!(await checkNetworkStatus())) return;
  
  try {
    const response = await api.get('/some-endpoint');
    // 성공 처리
  } catch (error) {
    // 오류 처리
  }
};
```

---

## 🔗 추가 리소스

- **Swagger UI**: `http://localhost:8080/swagger-ui.html`
- **API Docs**: `http://localhost:8080/api-docs`
- **테스트 결과**: `API_TEST_RESULTS.md`

## 📦 추가 패키지 설치

```bash
# 네트워크 상태 확인
npm install @react-native-community/netinfo

# 토스트 메시지 (선택사항)
npm install react-native-toast-message

# 로딩 인디케이터 (선택사항)
npm install react-native-loading-spinner-overlay
```

---

*이 문서는 CourseMeet API v1.1을 기준으로 작성되었습니다. (닉네임 중복 체크 API 추가)*
