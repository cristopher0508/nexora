import { createContext, useState } from "react";

type containerProps = {
    children: React.ReactNode;
}

export interface User {
    id: number,
    name: string,
    email: string,
    account_type: string
}

interface UserContextType {
    user: User |null,
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

export const UserContext = createContext<UserContextType | null>(null)

export const UserProvider = ({children}: containerProps) =>{
    const [user, setUser] = useState<User|null>(null)

    
    return(
        <UserContext.Provider value={{user,  setUser}}>
            {children}
        </UserContext.Provider>
    )
}