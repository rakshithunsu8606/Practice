import { combineReducers } from "redux";
import { CounterReducer } from "./Counter.Reducer";

export const Combi = combineReducers({
    count: CounterReducer
})