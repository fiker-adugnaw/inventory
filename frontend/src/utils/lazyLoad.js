import React, { lazy, Suspense } from 'react';

/**
 * Lazy loads a component with a fallback loader
 * @param {Function} importFunc - The () => import() function
 */
const lazyLoad = (importFunc) => {
    const Component = lazy(importFunc);

    return (props) => (
        <Suspense fallback={
            <div className="w-full h-screen flex items-center justify-center bg-black">
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 border-4 border-neon-cyan/20 border-t-neon-cyan rounded-full animate-spin mb-4"></div>
                    <p className="text-[10px] text-neon-cyan font-black uppercase tracking-[0.3em] animate-pulse">
                        Synchronizing Neural Modules...
                    </p>
                </div>
            </div>
        }>
            <Component {...props} />
        </Suspense>
    );
};

export default lazyLoad;
