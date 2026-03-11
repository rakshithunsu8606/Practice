import React, { useMemo, useState } from 'react';

function UseMemo(props) {
    const [count, setCount] = useState(0);

    const [num, setNum] = useState(0);

    console.log(num);
    const Factorial = () => {
        console.log("Factorial");
        
        let Fact=1
        for (let i=num;i>=1;i--) {
            Fact=Fact*i
        }

        return Fact
    }

    // const facto = Factorial()

    const facto=useMemo(()=>{
        return Factorial()
    },[num])

    return (
        <div>
            <button onClick={() => setCount(count - 1)}>-</button>
            {count}
            <button onClick={() => setCount(count + 1)}>+</button>

            <br /><br />
            {`Facto Is ${facto}`}
            <br /><br />
            <input type="number" placeholder='Enter The Number' onChange={(e) => setNum(parseInt(e.target.value))} />
        </div>
    );
}

export default UseMemo;