import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment } from '../../Redux/Action/Counter.action';

function Counter(props) {
    const dispatch=useDispatch()

    const Select=useSelector(state=>state.count)

    console.log(Select);
    
    const handleInc = () => {
        dispatch(increment())
    }

    const handleDec = () => {
        dispatch(decrement())
    }
    return (
        <div>
            <button onClick={handleDec}>-</button>
            {Select.count}
            <button onClick={handleInc}>+</button>
        </div>
    );
}

export default Counter;