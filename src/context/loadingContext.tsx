import { createContext } from "react"

const loadingContext = createContext<boolean>(false);

export function LoadingContext({children}: any){

  return(
    <loadingContext.Provider>
      {children}
    </loadingContext.Provider>
  )
}