import { useState, createContext, useContext, useEffect } from 'react';
import { useScreenType } from './useScreenType';

const ColsContext = createContext<{
    cols: number;
    setCols: (cols: number) => void;
} | null>(null);
export const ColsProvider: React.FC<{  children: React.ReactNode }> = ({ children}) => {
    const screen = useScreenType();
     const [cols, setCols] = useState(screen === "Desktop" ? 3 : 2);
      useEffect(() => {
    setCols(screen === "Desktop" ? 3 : 2);
  }, [screen]);
    if (screen == "Desktop") {
   
        return (
            <ColsContext.Provider value={{ cols, setCols }}>
                {children}
            </ColsContext.Provider>
        );
    }
    if (screen == "Mobile") {
      
        return (
            <ColsContext.Provider value={{ cols, setCols }}>
                {children}
            </ColsContext.Provider>
        );
    }
};
export const useColsToggle = () => {
    const context = useContext(ColsContext);
    if (!context) throw new Error('useColsToggle must be used within a ColsProvider');
    return context;
};
