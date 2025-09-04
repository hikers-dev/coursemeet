import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * * Get Usage
 * const searchData = await getItemByObject(key);
 *
 * // Object is Json
 *
 * * Set Usage
 * await setItemByObject(key, [value, ...searchData]);
 *
 * * Value Should be String
 * await setItemByObject(key, true); <= NO
 * await setItemByObject(key, "true"); <= OK
 */

/**
 * String 타입의 데이터를 저장합니다.
 * @param {string} key - 저장할 키 값
 * @param {string} value - 저장할 값
 * @returns {Promise<void>}
 */
export const setItemByString = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (error) {
    console.error('[AsyncStorage] setItemByString ERROR: ', error);
    throw error;
  }
};

/**
 * Object 타입의 데이터를 저장합니다.
 * @param {string} key - 저장할 키 값
 * @param {Object} value - 저장할 값
 * @returns {Promise<void>}
 */
export const setItemByObject = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('[AsyncStorage] setItemByObject ERROR: ', error);
    throw error;
  }
};

/**
 * String 타입의 데이터를 가져옵니다.
 * @param {string} key - 가져올 키 값
 * @returns {Promise<string>} - 가져온 값
 */
export const getItemByString = async key => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value ? value : '';
  } catch (error) {
    console.error('[AsyncStorage] getItemByString ERROR: ', error);
    return '';
  }
};

/**
 * Object 타입의 데이터를 가져옵니다.
 * @param {string} key - 가져올 키 값
 * @returns {Promise<Object>} - 가져온 값
 */
export const getItemByObject = async key => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value ? JSON.parse(value) : {};
  } catch (error) {
    console.error('[AsyncStorage] getItemByObject ERROR: ', error);
    return {};
  }
};

/**
 * 키 값에 해당하는 데이터를 삭제합니다.
 * @param {string} key - 삭제할 키 값
 * @returns {Promise<void>}
 */
export const removeItem = async key => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error('[AsyncStorage] removeItem ERROR: ', error);
    throw error;
  }
};

/**
 * 모든 데이터를 삭제합니다.
 * @returns {Promise<void>}
 */
export const clear = async () => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error('[AsyncStorage] clear ERROR: ', error);
    throw error;
  }
};
