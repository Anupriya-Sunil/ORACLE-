import React, { Fragment } from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const UseEffectHook = () => {
   const [name, setName] = useState("")
  useEffect(() => {
    /* alert("Welcome");*/
    setName(prompt("Enter your name"));
    /* confirm("Are you sure");*/ 
  }, [])
 console.log(name)
  return (
    <div>
      {name}
    </div>
  )
}
export default UseEffectHook