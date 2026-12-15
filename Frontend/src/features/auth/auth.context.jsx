import { createContext, useState, useEffect } from "react";
import { getMe } from "./services/auth.api";

export const AuthContext = createContext();

export const AuthProvider = ({ children })=>{
    
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    // Check if user is already logged in on app mount (session lives in an httpOnly cookie)
    useEffect(() => {
        let cancelled = false

        const checkUser = async () => {
            try {
                const userData = await getMe();
                if (!cancelled) setUser(userData.user);
            } catch {
                // No active session — that's expected for signed-out visitors
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        checkUser();
        return () => { cancelled = true }
    }, []);

    return (
        <AuthContext.Provider value= {{user, setUser, loading, setLoading}}>      
            {children}
        </AuthContext.Provider>
    )
}
