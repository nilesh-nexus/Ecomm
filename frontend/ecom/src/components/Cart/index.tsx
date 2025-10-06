import CartItemImage from "../CartItemImage";
import QtySelector from "../QtySelector";

const CartWithProduct = ({product}) => {
    return(
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 mt-5 items-start">
            <div className="lg:col-span-2 max:h-[70vh]">
                {
                    cart.map((product) => (
                        <div className="bg-white flex justify-between p-4 sm:p-6 rounded-lg shadow space-y-4" key={product.productId}>
                            <div className="flex flex-col sm:flex-row items-center sm:items-start">
                                <CartItemImage productImages={product.images[0]}/>
                                <div className="flex flex-col px-5 flex-grow w-full">
                                    <span className="text-md sm:text-lg font-bold">{product.name}</span>
                                    <span className="text-md sm:text-lg font-bold">Color: Gold</span>
                                    <span>
                                        <QtySelector 
                                            qtyMinus={decreaseItem} 
                                            qtyPlus={increaseItem} 
                                            qty={product.quantity}
                                            product={product}
                                            actionFrom="cart"
                                        />
                                    </span>
                                </div>

                            </div>
                            <div className="flex items-end flex-col space-y-2 mr-5">
                                <div className="flex justify-between">
                                    <span className="text-md font-bold">Total Item: </span>
                                    <span className="ml-1">{product.quantity}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-md font-bold">Price: </span>
                                    <span className="ml-2">{product.quantity * product.price}</span>
                                </div>
                                <div className="">
                                    <button 
                                        onClick={() => handleRemoveCart(product)}>
                                        <AiFillDelete size={25}/>
                                    </button>
                                </div>
                            </div>          
                        </div>
                    ))
                }
            </div>
            
            <div className="col-span-1 bg-white p-6 rounded-lg shadow-lg space-y-4">
                <div className="flex flex-col">
                    <button
                        className="border border-solide border-black bg-teal-800 text-white rounded-md h-[40] mb-5"
                        >
                        Apply Coupon
                    </button>
                </div>
                <h1 className="text-xl font-bold">Price Summary</h1>
                <div className="space-y-2 text-gray-700">
                    <div className="flex justify-between">
                        <span>Order Total</span>
                        <span>₹{totalPrice}</span>
                    </div>

                    <div className="flex justify-between text-green-600">
                        <span className="">Discount</span>
                        <span>₹0</span>
                    </div>

                    <div className="flex justify-between">
                        <span>Shipping</span>
                        <span>₹90</span>
                    </div>

                    <div className="border-t pt-2 border-gray-400 flex justify-between">
                        <span>Total Pay</span>
                        <span>₹{actualPrice}</span>
                    </div>
                </div>
                <div className="flex flex-col">
                    <button 
                        className="border border-solide border-black bg-teal-800 text-white rounded-md h-[40] mt-5">
                        Checkout
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CartWithProduct;