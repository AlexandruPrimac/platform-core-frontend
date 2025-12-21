export default function LibraryErrorState() {
    return (
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6 text-center">
            <p className="text-red-400 font-medium">Failed to load games</p>
            <p className="text-gray-400 text-sm mt-1">Please try again later</p>
        </div>
    );
}