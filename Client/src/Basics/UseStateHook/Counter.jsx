import React from 'react'
import { useState } from 'react'

const Counter = () => {
    const [count, setCounter] = useState(0)
    return (
        <div>
            <div>
                <input type="button" value="increment" onClick={() => setCounter(count + 1)} />

                <div> {count} </div>
            </div>

        </div>
    )
}

export default Counter