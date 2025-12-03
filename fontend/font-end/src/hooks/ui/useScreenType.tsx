import { useEffect, useState } from "react";

const getScreenType = (): 'Desktop' | 'Mobile' => {
    if (typeof window === 'undefined') return 'Desktop';

    const { innerWidth, devicePixelRatio } = window;
    const realWidth = innerWidth / devicePixelRatio;

    return realWidth >= 768 ? 'Desktop' : 'Mobile';
};

export const useScreenType = (): 'Desktop' | 'Mobile' => {
    const [screen, setScreen] = useState<'Desktop' | 'Mobile'>(getScreenType());

    useEffect(() => {
        const handleResize = () => {
            setScreen(getScreenType());
        };
        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return screen;
};
