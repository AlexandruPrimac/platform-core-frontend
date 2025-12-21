import BasketItemComponent from "./BasketItem"
import type {Basket, BasketItem} from "../../model/store/basket.ts";


interface BasketItemsListProps {
    basket: Basket | null | undefined
    isVisible: boolean
    handleRemoveItem: (gameId: string) => void
}

export default function BasketItemsList({
                                            basket,
                                            isVisible,
                                            handleRemoveItem
                                        }: BasketItemsListProps) {

    return (
        <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-bold mb-4">Cart Items</h2>

            {basket?.items.map((item: BasketItem, index: number) => (
                <BasketItemComponent
                    key={item.gameId}
                    item={item}
                    index={index}
                    isVisible={isVisible}
                    handleRemoveItem={handleRemoveItem}
                />
            ))}
        </div>
    )
}