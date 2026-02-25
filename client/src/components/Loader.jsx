export default function Loader() {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-100/50 dark:bg-[#020617]/50 backdrop-blur-sm transition-colors duration-300">
            <div className="flex flex-col items-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
                <p className="mt-4 text-blue-600 font-bold animate-pulse text-lg">Loading AlumniSphere...</p>
            </div>
        </div>
    );
}
