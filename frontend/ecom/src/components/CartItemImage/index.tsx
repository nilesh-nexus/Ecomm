import Image from "next/image";
const CartItemImage = ({ productImages }) => {
    return (
        <div className="flex-shrink-0">
            <Image
                src={productImages}
                alt="Product Image"
                width={120}
                height={120}
                className="rounded-xl w-40 h-32 sm:w-40 sm:h-32 object-cover"
            />
        </div>
    );
};

export default CartItemImage;
