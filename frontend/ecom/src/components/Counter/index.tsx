import { useCounterState } from "./_store";
import usePersistStore from "./helpers/usePersistStore";

const Counter = () => {
    // const {count, increase, decrease} = useCounterState((state) => state);
    const store = usePersistStore(useCounterState, (state) => state)
    return(
        <main className="flex justify-center">
            <div className="flex flex-col items-center">
                <h1>
                    Counter : <span>{store?.count}</span>
                </h1>
                <div className="">
                    <button 
                        onClick={store?.increase}
                        className="border border-solid border-black rounded-md w-[100]">
                        Increase
                    </button>

                    <button
                        onClick={store?.decrease}
                        className="border border-solid border-black rounded-md w-[100]">
                        Decrease
                    </button>
                </div>
            </div>
        </main>
    )
}

export default Counter;