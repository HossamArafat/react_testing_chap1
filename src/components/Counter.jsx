import { useState } from 'react'

const Counter = () => {
  const [count, setCount] = useState(0)
  const increment = () => {
    setTimeout(() => {
      setCount(count+1)
    }, 400);
  }

  return (
    <div>
      <div data-testid='counter'>{count}</div>
      <button data-testid='up' onClick={increment}>Up</button>
      <button data-testid= 'down' onClick={()=>setCount(count-1)}>Down</button>
      {
        count !== 0 && <button data-testid='reset' onClick={()=>setCount(0)}>Reset</button>
      }
    </div>
  )
}

export default Counter
