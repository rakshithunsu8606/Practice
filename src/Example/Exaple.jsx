import React, { useEffect, useState } from 'react';

function Exaple({ callBack }) {
    const [list, setList] = useState([])

    // console.log(callBack());

    useEffect(() => {
        setList(callBack());
    }, [callBack])

    console.log(list);


    return (
        <div>
            {
                list.map((v) => {
                    return (
                        <p>{v}</p>
                    )
                })
            }
        </div>
    );
}

export default Exaple;