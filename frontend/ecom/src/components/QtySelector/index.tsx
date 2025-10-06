const QtySelector = ({ qtyMinus, qtyPlus, qty, setQty, product, actionFrom }) => {
    const handleQtyMinus = () => {
        if (actionFrom === 'cart') {
            qtyMinus(product);
        } else {
            if (qty > 1) {
                setQty(qty - 1);
            }
        }
    };

    const handleQtyPlus = () => {
        if (actionFrom === 'cart') {
            qtyPlus(product);
        } else {
            if (qty < 10) {
                setQty(qty + 1);
            }
        }
    };

    return (
        <div className="mt-2 flex items-center space-x-2 border border-gray-300 rounded-md w-fit px-2 py-1">
            <button
                onClick={handleQtyMinus}
                disabled={qty <= 1}
                className={`px-3 py-1 text-lg font-bold text-white rounded ${
                    qty <= 1 ? 'bg-gray-400 cursor-not-allowed' : 'bg-teal-700 hover:bg-red-600'
                }`}
            >
                −
            </button>
            <input
                type="number"
                value={qty}
                readOnly
                className="w-12 text-center border-none outline-none bg-transparent text-lg"
            />
            <button
                onClick={handleQtyPlus}
                disabled={qty >= 10}
                className={`px-3 py-1 text-lg font-bold text-white rounded ${
                    qty >= 10 ? 'bg-gray-400 cursor-not-allowed' : 'bg-teal-700 hover:bg-green-600'
                }`}
            >
                +
            </button>
        </div>
    );
};

export default QtySelector;
