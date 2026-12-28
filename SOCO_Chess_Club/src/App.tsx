import { useState } from 'react'
import './App.css'
import { Outlet } from 'react-router-dom';




function App() {
  const [count, setCount] = useState(0)



  return (
    <>
      <section id="center">
        <div id="center-title">
          <h1 color='black'>SOCO Chess Club</h1>
        </div>

      </section>

      <section id="task-bar">
            <button id='task-button'>
              <p>Posts</p>
            </button>

            <button>
              <p>Information</p>
            </button>

            <button>
              <p>Games</p>
            </button>

            <button>
              <p>About Us</p>
            </button>
      </section>

      
{/*
      
      <svg className="icon" role="presentation" aria-hidden="true">
        <use href="/icons.svg#documentation-icon"></use>
      </svg>
    
      <li>
        <a href="https://vite.dev/" target="_blank">
          <img className="logo" src={viteLogo} alt="" />
          Explore Vite
        </a>
      </li>
           


      <div className="ticks"></div>
      <section id="spacer"></section>
      */}
    </>
  )
}

export default App
