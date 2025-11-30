import {Trash2} from "lucide-react"

interface BasketItemProps {
    item: any
    index: number
    isVisible: boolean
    handleRemoveItem: (gameId: string) => void
}

export default function BasketItem({
                                       item,
                                       index,
                                       isVisible,
                                       handleRemoveItem
                                   }: BasketItemProps) {

    return (
        <div
            className={`group relative glass-effect border-2 border-border/50 rounded-2xl p-6 hover:border-primary/50 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
            }`}
            style={{transitionDelay: `${(index + 1) * 50}ms`}}
        >
            <div className="flex items-center gap-6">
                {/* Image */}
                <div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-primary/20">
                    <img
                        src={item.iconUrl || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-xl mb-2 truncate">{item.name}</h3>
                    <span
                        className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        {item.price === 0 ? "Free" : `€${item.price.toFixed(2)}`}
                    </span>
                </div>

                {/* Remove */}
                <button
                    onClick={() => handleRemoveItem(item.gameId)}
                    className="p-3 hover:bg-destructive/10 text-destructive/70 rounded-xl transition-all"
                >
                    <Trash2 className="w-5 h-5"/>
                </button>
            </div>
        </div>
    )
}
