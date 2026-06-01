import { useState } from 'react'

function App() {

  let [counter, setCounter] = useState(5)

  const addValue = () => {
    setCounter(prev => {
      if (prev < 20) return prev + 1
      return prev
    })
  }

  const RemoveValue = () => {
    setCounter(prev => {
      if (prev > 0) return prev - 1
      return prev
    })
  }

  return (
    <>
      <h2>Counter Value: {counter}</h2>

      <button
        onClick={addValue}
        disabled={counter >= 20}
      >Add Value</button>

      <br />

      <button
        onClick={RemoveValue}
        disabled={counter <= 0}
      >Remove Value</button>
    </>
  )
}

export default App