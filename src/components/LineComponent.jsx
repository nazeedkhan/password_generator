import React from 'react'

const LineComponent = ({rotateValue}) => {
  return (
    <hr className={`text-gray-700 w-px ${rotateValue}`} />
  )
}

export default LineComponent