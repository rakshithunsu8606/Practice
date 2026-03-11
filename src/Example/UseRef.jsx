import React, { useRef } from 'react';

function UseRef(props) {

    // const x = (document.getElementById("name"));

    // const y = (document.getElementById("description"));

    const x = useRef(null);

    const y = useRef(null);

    // console.log(x,y);
    


    const handleSubmit = (e) => {
        e.preventDefault();

        // console.log(e);
        console.log(x.current.value, y.current.value);

    }

    return (
        <div>
            <form action="" onSubmit={handleSubmit}>
                <input type="text" id='name' ref={x} />
                <br /><br />
                <input type="text" id='description' ref={y} />
                <br /><br />
                <input type="submit" />
            </form>
        </div>
    );
}

export default UseRef;