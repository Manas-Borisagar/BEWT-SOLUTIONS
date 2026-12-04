import { useState, useEffect } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  const [data, setData] = useState([]);
  useEffect(() => {
    fetch('http://localhost:3006/getAll').then(res => res.json()).then(data => setData(data.data))
  }, []);

  return <>
    {
      data.map((fac) => {
        return (
          <ul key={fac._id}>
            <li>{fac.name}</li>
            <li>{fac.designation}</li>
          </ul>
        )
      }
      )
    }
  </>
}

export default App;
