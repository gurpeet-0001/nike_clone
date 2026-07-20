import { createContext, useState, useEffect } from "react"

export const authContext = createContext()

export function AuthProvider({ children }) {

    const [auth,setAuth] = useState(null)
    const [type,settype] = useState(null)

    useEffect(()=>{
        setAuth(JSON.parse(localStorage.getItem("token")))
        settype(JSON.parse(localStorage.getItem("type")))
    },[])

    return(
        <authContext.Provider value={{auth,setAuth,type,settype}}>
            {children}
        </authContext.Provider>
    )
}