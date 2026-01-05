import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Plus, Minus, RotateCcw, GripVertical } from 'lucide-react';
import ThemeToggle from '../ThemeToggle';

const SplitScreen = ({ left, right }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [zoomLevel, setZoomLevel] = useState(0.5);
    const [leftWidth, setLeftWidth] = useState(40); // Initial percentage for desktop
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef(null);

    // Auto-adjust zoom on resize
    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            if (width >= 1536) setZoomLevel(1);
            else if (width >= 1280) setZoomLevel(0.9);
            else if (width >= 1024) setZoomLevel(0.8);
            else if (width >= 768) setZoomLevel(0.7);
            else if (width >= 640) setZoomLevel(0.5);
            else {
                // Mobile: Fit to screen with padding
                const resumeWidth = 794; // 210mm in pixels (~96 DPI)
                const availableWidth = width - 48; // 32px padding + margins
                const scale = Math.min(0.5, availableWidth / resumeWidth);
                setZoomLevel(scale);
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const startResizing = React.useCallback(() => {
        setIsDragging(true);
    }, []);

    const stopResizing = React.useCallback(() => {
        setIsDragging(false);
    }, []);

    const resize = React.useCallback(
        (mouseMoveEvent) => {
            if (isDragging && containerRef.current) {
                const containerRect = containerRef.current.getBoundingClientRect();
                const newLeftWidth =
                    ((mouseMoveEvent.clientX - containerRect.left) / containerRect.width) * 100;

                // Limit the width between 20% and 70%
                if (newLeftWidth >= 20 && newLeftWidth <= 70) {
                    setLeftWidth(newLeftWidth);
                }
            }
        },
        [isDragging]
    );

    useEffect(() => {
        window.addEventListener("mousemove", resize);
        window.addEventListener("mouseup", stopResizing);
        return () => {
            window.removeEventListener("mousemove", resize);
            window.removeEventListener("mouseup", stopResizing);
        };
    }, [resize, stopResizing]);


    const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.1, 1.5));
    const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.1, 0.3));
    const handleReset = () => {
        const width = window.innerWidth;
        if (width >= 1536) setZoomLevel(1);
        else if (width >= 1280) setZoomLevel(0.9);
        else if (width >= 1024) setZoomLevel(0.8);
        else if (width >= 768) setZoomLevel(0.7);
        else if (width >= 640) setZoomLevel(0.5);
        else {
            // Reset to fit screen on mobile
            const resumeWidth = 794;
            const availableWidth = width - 48;
            setZoomLevel(Math.min(0.5, availableWidth / resumeWidth));
        }
    };

    return (
        <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300 overflow-hidden">
            {/* Header Bar */}
            <header className="flex items-center justify-between px-4 sm:px-6 py-3 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm z-30 shrink-0">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden text-gray-600 dark:text-gray-300 p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                    <img src="/logo.png" alt="ResumeFlow Logo" className="w-8 h-8 rounded" />
                    <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-400 bg-clip-text text-transparent truncate">ResumeFlow</h1>
                </div>
                <div className="flex items-center gap-4">
                    <ThemeToggle />
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden relative" ref={containerRef}>
                {/* Left Side: Editor (Drawer on mobile, Resizable Sidebar on desktop) */}
                <div
                    className={`
                        fixed inset-y-0 left-0 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 shadow-xl z-20
                        transform transition-transform duration-300 ease-in-out w-4/5 sm:w-1/2
                        md:relative md:translate-x-0 md:shadow-none md:inset-auto md:h-full md:block
                        ${isMobileMenuOpen ? 'translate-x-0 pt-16 md:pt-0' : '-translate-x-full'}
                    `}
                    style={{ width: window.innerWidth >= 768 ? `${leftWidth}%` : undefined }}
                >
                    <div className="h-full overflow-y-auto custom-scrollbar">
                        {left}
                    </div>
                    {/* Close button for mobile inside drawer */}
                    <button
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="md:hidden absolute top-4 right-4 p-2 bg-gray-100 dark:bg-gray-700 rounded-full shadow-sm"
                    >
                        <X size={20} className="text-gray-500 dark:text-gray-300" />
                    </button>
                </div>

                {/* Overlay for mobile drawer */}
                {isMobileMenuOpen && (
                    <div
                        className="fixed inset-0 bg-black/50 z-10 md:hidden"
                        onClick={() => setIsMobileMenuOpen(false)}
                    ></div>
                )}

                {/* Resizer Handle (Desktop Only) */}
                <div
                    className="hidden md:flex w-4 bg-gray-100 dark:bg-gray-900 items-center justify-center cursor-col-resize hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors z-30"
                    onMouseDown={startResizing}
                >
                    <div className="w-1 h-8 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                </div>

                {/* Right Side: Preview */}
                <div className="flex-1 h-full bg-gray-100 dark:bg-gray-900 overflow-hidden relative flex flex-col">
                    {/* Scrollable Container */}
                    <div className="flex-1 overflow-auto p-4 sm:p-8 flex items-start relative custom-scrollbar">
                        <div
                            className="shadow-2xl bg-white mb-20 mx-auto transition-all duration-200 ease-out"
                            style={{
                                width: '210mm',
                                minHeight: '297mm',
                                zoom: zoomLevel
                            }}
                        >
                            {right}
                        </div>
                    </div>

                    {/* Floating Zoom Controls */}
                    <div className="fixed bottom-6 right-6 flex flex-col gap-2 bg-white dark:bg-gray-800 p-2 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
                        <button
                            onClick={handleZoomIn}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-600 dark:text-gray-300 transition-colors"
                            title="Zoom In"
                        >
                            <Plus size={20} />
                        </button>
                        <button
                            onClick={handleReset}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-600 dark:text-gray-300 transition-colors"
                            title="Fit to Screen"
                        >
                            <RotateCcw size={18} />
                        </button>
                        <button
                            onClick={handleZoomOut}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-600 dark:text-gray-300 transition-colors"
                            title="Zoom Out"
                        >
                            <Minus size={20} />
                        </button>
                        <div className="text-[10px] text-center font-medium text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-1">
                            {Math.round(zoomLevel * 100)}%
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SplitScreen;
