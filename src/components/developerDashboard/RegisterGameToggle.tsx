import {Plus} from "lucide-react"

interface RegisterGameToggleProps {
    isOpen: boolean
    onToggle: () => void
}

export default function RegisterGameToggle({
                                               isOpen,
                                               onToggle,
                                           }: RegisterGameToggleProps) {
    return (
        <div className="flex justify-end items-end mb-8">
            <button
                onClick={onToggle}
                className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
                {isOpen ? "Cancel" : (
                    <>
                        <Plus size={18}/>
                        Register Game
                    </>
                )}
            </button>
        </div>
    )
}
