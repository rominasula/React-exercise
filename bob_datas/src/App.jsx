import { useState, useEffect } from 'react'
import { getBobData } from './data'
import './App.css'

function App() {
  const [bob, setBob] = useState({})

  // useEffect runs after the component first loads
  useEffect(() => {
    const interval = setInterval(() => {
      // create an interval that updates Bob's data every 1.5 seconds
      setBob(getBobData())
    }, 1500)

    // clear the interval when the component unmounts
    return () => clearInterval(interval)
  }, [])

  return (
    <div id="app" style={{ padding: '1rem' }}>
      <h1>Hello! This is {bob?.name ?? 'someone new'}</h1>

      <h2>
        {bob?.age
          ? `I am ${bob.age} years old.`
          : `I am immortal and have no age.`}
      </h2>

      <h2>
        {bob?.address?.street && bob?.address?.zip
          ? `I live on ${bob.address.street}, ${bob.address.zip}.`
          : "I am currently unhoused."}
      </h2>

      <h2>
        {bob?.family?.[0]?.relation && bob?.family?.[0]?.name
          ? `I have a ${bob.family[0].relation} named ${bob.family[0].name}.`
          : "I am alone in the world."}
      </h2>

      <h2>
        {bob?.secret?.topSecret?.fact
          ? `Secret: ${bob.secret.topSecret.fact}.`
          : `Invalid Clearance Level!`}
      </h2>
    </div>
  )
}

export default App
