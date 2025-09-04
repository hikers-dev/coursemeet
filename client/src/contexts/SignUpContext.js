import {createContext, useState, useContext} from 'react';

const SignUpContext = createContext();

export function SignUpProvider({children}) {
  return <SignUpContext.Provider value={{}}>{children}</SignUpContext.Provider>;
}

export function useSignUpContext() {
  return useContext(SignUpContext);
}
