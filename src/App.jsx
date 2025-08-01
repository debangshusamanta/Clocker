import { useState } from 'react'


function App() {

  const [Timer, setTimer] = useState('')


  setInterval(() => {

    let hours = new Date().getHours();
    let minutes = new Date().getMinutes();
    let seconds = new Date().getSeconds();

    if (hours > 12) {
      hours = hours - 12;
    }
    if (seconds < 10) {
      seconds = '0' + seconds;
    }
    if (minutes < 10) {
      minutes = '0' + minutes;
    }
    if (hours < 10) {
      hours = '0' + hours;
    }

    setTimer(`${hours} : ${minutes} : ${seconds}`)

  }, 1000);


  return (
    <>
      <div className='w-full h-screen bg-gradient-to-tr from-blue-900 to-violet-900 relative flex justify-center items-center'>
        <div className='bg-blue-500 w-[250px] h-[250px] rounded-2xl absolute lg:left-[500px] md:left-[400px]  lg:top-[200px] md:top-[120px] rotate-45'></div>
        <div className='bg-pink-500 w-[300px] h-[300px] rounded-full absolute lg:right-[500px] md:right-[400px] lg:top-[400px]'></div>

        <div className='backdrop-blur-md bg-white/20 w-[90%] xl:w-[60%] lg:w-[70%] md:w-[85%] h-[300px] rounded-2xl flex justify-center items-center xl:px-10 text-6xl md:text-9xl lg:text-9xl xl:text-9xl 2xl:text-9xl text-white'>{Timer}</div>
      </div>
    </>
  )
}

export default App
