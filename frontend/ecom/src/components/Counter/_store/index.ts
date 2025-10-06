import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

//STATE STATE
interface States {
    count : number
}

//ACTION INTERFACE
interface Action {
    increase: () => void,
    decrease: () => void
}

// useCounterStore
export const useCounterState = create(
    persist<States & Action>((set) =>({
        //STATE
        count:0,

        //ACTION
        increase : () => set ((state) => ({ count : state.count + 1 })),
        decrease : () => set ((state) => ({ count : state.count - 1 }))
    }),
    {
        name:'count-store',
        storage:createJSONStorage(() => localStorage)
    }
));