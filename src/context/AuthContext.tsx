import { createContext, useContext, useEffect, useState } from "react";
import superbase from "../superbase/superbaseclient";
import type { Session } from "@supabase/supabase-js";

type AuthContext = {
  session: Session | null;
  sessionLoading: boolean;
  signUp: (email: string, password: string) => Promise<{
    success: boolean;
    errorMessage: string;
    data?: undefined;
} | {
    success: boolean;
    errorMessage?: undefined;
}>
  signIn: (email: string, password: string) => Promise<{
    success: boolean;
    errorMessage: string;
    data?: undefined;
} | {
    success: boolean;
    errorMessage?: undefined;
}>
}

type AuthContextProp = {
  children: React.ReactNode;
};

 const authContext = createContext<AuthContext | null>(null);

export function AuthContext({ children }: AuthContextProp) {
  const [session, setSession] = useState<Session | null>(null);
  const [sessionLoading, setSessionLoading] = useState(true);

  useEffect(() => {
    superbase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setSessionLoading(false);
    });

    superbase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
  }, []);

  //sign up
  const signUp = async (email: string, password: string) => {
    const { error, data } = await superbase.auth.signUp({
      email,
      password,
    });
    if(error){
       return {success: false , errorMessage: error?.message}
    }
     return {success: true , data}
  };

  //sign in
  const signIn = async (email: string, password: string) => {
    const { error, data } = await superbase.auth.signInWithPassword({
      email,
      password,
    });
    if(error){
       return {success: false , errorMessage: error?.message}
    }
     return {success: true , data}
  };

  return (
    <authContext.Provider value={{ session, sessionLoading, signUp, signIn }}>
      {children}
    </authContext.Provider>
  );
}

export function UserAuth() {
  const auth = useContext(authContext)
  if (!auth) {
  throw new Error("AuthContext must be used within a Provider");
}
  return auth;
}
