import {Plus} from "lucide-react"

interface RegisterInternalGameToggleProps {
    isOpen: boolean
    onToggle: () => void
}

export default function RegisterInternalGameToggle({
                                                       isOpen,
                                                       onToggle,
                                                   }: RegisterInternalGameToggleProps) {
    return (
        <div className="flex justify-between items-end mb-8">
            <button
                onClick={onToggle}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors"
            >
                <Plus size={18}/>
                {isOpen ? "Cancel" : "Register Internal Game"}
            </button>
        </div>
    )
}
