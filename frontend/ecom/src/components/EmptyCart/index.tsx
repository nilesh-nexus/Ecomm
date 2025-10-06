import Image from "next/image"
import { GrCart } from "react-icons/gr"
import emptyCart from '@public/empty_cart.svg'
import { useRouter } from "next/navigation"

const EmptyCart = () =>{
    const router = useRouter();
    const handleContinueShopping = () =>{
        router.push('/product')
    }
    return(
        <main>
            <div className="flex flex-col items-center">
                <Image 
                    src={emptyCart}
                    className="md:w-60 md:h-60 mx-auto w-40 h-40"
                    alt="empty-cart"
                />
                <span className="mt-5 md:text-lg text-gray-700 text-center">
                    Must add item to the cart before you proceed to Checkout.
                </span>

                <button 
                    className="cursor-pointer mt-5 flex items-center justify-center gap-2 rounded-md border border-teal-700 bg-teal-700 px-10 py-2 md:text-lg  text-white hover:bg-teal-800 transition duration-200"
                    onClick={handleContinueShopping}
                >
                    <GrCart className="text-xl" />
                    Continue Shopping
                </button>

            </div>
        </main>
    )
}

export default EmptyCart