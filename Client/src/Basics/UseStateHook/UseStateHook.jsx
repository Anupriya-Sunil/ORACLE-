import React from 'react'
import { useState } from 'react'

const UseStateHook = () => {
  const [name, setName] = useState("Dodo")
  return (
    <div>{name}
      <div>
        <button onClick={() => setName("Dodo the explorer")}>Change Name</button>


      </div>

    </div>
  )
}

export default UseStateHook