import React, { useEffect, useState } from 'react'
import { Audio } from 'react-loader-spinner'
import Home from './Home'
import './Loader.css'

function Loader() {

  const [loader, setLoader] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoader(true)
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div>
      {!loader ? (
        <div className="loader-container">
          <Audio color="#101010" backgroundColor="#00c189" />
        </div>
      ) : (
        <Home />
      )}
    </div>
  )
}

export default Loader