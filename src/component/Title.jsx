import React from 'react'

const Title = ({title}) => {
  return (
    <div className="text-center py-6">
      <h2 className="text-3xl font-bold text-blue-400">
        {title}
      </h2>
    </div>
  )
}

export default Title