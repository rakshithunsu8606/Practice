import { applyMiddleware, createStore } from "redux"
import { Combi } from "./Redux/Reducer"
import { thunk } from "redux-thunk"

export const Confstore = () => {
    const store=createStore(Combi,applyMiddleware(thunk))

    return store
}