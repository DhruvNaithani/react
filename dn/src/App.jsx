import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css';
import Students from './container/Students';


function App() {
  

  return (
    <div className='parent'>
    <h1 className='heading'>STUDENTS INFORMATION</h1>
    <Students user='Dhruv Naithani' course='Computer Science' marks={96}/>
    <Students user='Dewansh Dwivedi' course='Computer Science' marks={98}/>
    <Students user='Ashutosh Tiwari' course='Computer Science' marks={96}/>
    <Students user='Devyansh Bhardwaj' course='Computer Science' marks={88}/>
    <Students user='Dev Singh' course='Computer Science' marks={95}/>
    </div>
  );
}
export default App;
