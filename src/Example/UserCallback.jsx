import React, { useCallback, useState } from 'react';
import Exaple from './Exaple';

function UserCallback(props) {
    const [theme, setTheme] = useState(false)
    const [num, setNum] = useState(0)

    console.log(theme);

    // const getlist = () => {
    //     return [num, num + 1, num + 2]

    // }


    // getlist()

    const getlist = useCallback(() => {
        console.log("CallBack");
        
        return [num, num + 1, num + 2]

    }, [num])


    return (
        <div style={{
            backgroundColor: theme ? 'black' : 'white',
            color: theme ? 'white' : 'black',
            height: '100vh'
        }}>
            <button onClick={() => setTheme(!theme)}>Switch Theme</button>

            <input type="number" placeholder='Enter The Number' onChange={(e) => setNum(parseInt(e.target.value))} />

            <Exaple callBack={getlist} />
        </div>
    );
}

export default UserCallback;