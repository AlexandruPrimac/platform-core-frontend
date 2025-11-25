// src/components/basket/BasketSidebar.tsx

import {ShoppingCart, Trash2, X} from 'lucide-react'
import {useBasket} from '../../context/BasketContext'

export default function BasketSidebar() {
    const {basket, isLoading, removeFromBasket, clearBasket, isBasketOpen, setIsBasketOpen} = useBasket()

    const handleRemoveItem = async (gameId: string) => {
        await removeFromBasket(gameId)
    }

    const handleClearBasket = async () => {
        if (basket && basket.items.length > 0) {
            if (confirm('Are you sure you want to clear all items from your basket?')) {
                await clearBasket()
            }
        }
    }

    return (
        <>
            {/* Backdrop */}
            {isBasketOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
                    onClick={() => setIsBasketOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div
                className={`fixed right-0 top-0 h-full w-full sm:w-96 bg-slate-900 border-l-2 border-purple-500/30 shadow-2xl z-50 transform transition-transform duration-300 ${
                    isBasketOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="p-6 border-b border-purple-500/20">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                                <div
                                    className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg shadow-lg">
                                    <ShoppingCart className="w-6 h-6 text-white"/>
                                </div>
                                <h2 className="text-2xl font-bold text-white">Your Basket</h2>
                            </div>
                            <button
                                onClick={() => setIsBasketOpen(false)}
                                className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
                            >
                                <X className="w-6 h-6 text-slate-400"/>
                            </button>
                        </div>
                        {basket && basket.items.length > 0 && (
                            <p className="text-sm text-slate-400">
                                {basket.items.length} item{basket.items.length !== 1 ? 's' : ''}
                            </p>
                        )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6">
                        {isLoading ? (
                            <div className="flex items-center justify-center py-12">
                                <div
                                    className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"/>
                            </div>
                        ) : !basket || basket.items.length === 0 ? (
                            <div className="text-center py-12">
                                <div
                                    className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <ShoppingCart className="w-10 h-10 text-slate-600"/>
                                </div>
                                <p className="text-slate-400 text-lg font-medium">Your basket is empty</p>
                                <p className="text-slate-500 text-sm mt-2">Add some games to get started!</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {basket.items.map((item) => (
                                    <div
                                        key={item.gameId}
                                        className="group relative bg-slate-800/50 border border-slate-700/50 hover:border-purple-500/50 rounded-xl p-4 transition-all"
                                    >
                                        <div className="flex gap-4">
                                            {/* Game Image */}
                                            <img
                                                src={item.iconUrl || '/placeholder.svg?height=80&width=80'}
                                                alt={item.name}
                                                className="w-20 h-20 object-cover rounded-lg"
                                            />

                                            {/* Game Info */}
                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-white font-semibold line-clamp-2 mb-2">
                                                    {item.name}
                                                </h3>
                                                <p className="text-green-400 font-bold text-lg">
                                                    ${item.price}
                                                </p>
                                            </div>

                                            {/* Remove Button */}
                                            <button
                                                onClick={() => handleRemoveItem(item.gameId)}
                                                className="p-2 hover:bg-red-500/20 rounded-lg transition-colors group-hover:opacity-100 opacity-0"
                                            >
                                                <Trash2 className="w-5 h-5 text-red-400"/>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    {basket && basket.items.length > 0 && (
                        <div className="p-6 border-t border-purple-500/20 space-y-4">
                            {/* Total */}
                            <div className="flex items-center justify-between text-xl font-bold">
                                <span className="text-white">Total:</span>
                                <span className="text-green-400">${basket.totalPrice.toFixed(2)}</span>
                            </div>

                            {/* Actions */}
                            <div className="space-y-2">
                                <button
                                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-3 rounded-lg font-semibold transition-all shadow-lg"
                                >
                                    Proceed to Checkout
                                </button>
                                <button
                                    onClick={handleClearBasket}
                                    className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-red-500/50 text-slate-300 hover:text-red-400 py-2.5 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
                                >
                                    <Trash2 className="w-4 h-4"/>
                                    Clear Basket
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}