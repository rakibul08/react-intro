import React from 'react'

export default function Button({btnText,className}) {
  return (
    <>
    <button className={`bg-[#22C55E] text-white py-5 px-3 ml-3 m-5 space-y-3 border rounded ${ className}`}>{btnText}</button>
    </>
  )
}
