import { createContext } from "react"

const loadingContext = createContext<boolean>(false);

export function LoadingContext({children}: {children: React.ReactNode}){

  return(
    <loadingContext.Provider value={false}>
      {children}
    </loadingContext.Provider>
  )
}