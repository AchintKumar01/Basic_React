import { createContext, useContext } from "react";

// another way of creating context and providing context
export const ThemeContext = createContext({ //we can provide variable and function throught the context
    themeMode: "light",
    darkTheme: () => {},
    lightTheme: () => {},
})

export const ThemeProvider = ThemeContext.Provider

export default function useTheme(){ // this is custom hook by using this we get the access of the context
    return useContext(ThemeContext)
}