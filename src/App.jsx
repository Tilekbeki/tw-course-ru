import './App.css'

export function App() {

  return (
    <div className='container mx-auto relative'>
      <div>
        <h1 className='text-5xl font-bold text-orange-400 text-center mt-23
      '>
          Hello Taillwind
        </h1>
        <button className='rounded bg-orange-500 hover:bg-orange-400 transition-colors ease-in-out duration-300 mt-10 mx-auto block px-2 border border-white/50 border-solid'>Click me</button>
        <div className='bg-blue-400 mt-5 w-24 h-32 animate-pulse'>Width & Height</div>
        <div className='flex items-center gap-5'>
          <div className='bg-blue-300 w-20 h-20'/>
          <div className='bg-blue-300 w-20 h-20'/>
        </div>
        <div className='grid grid-cols-2 gap-5'>
          <div className='bg-blue-500 h-20'/>
          <div className='bg-blue-500 h-20'/>
        </div>
      </div>


      

      <div className='fixed inset-0 bg-black/30 backdrop-blur-md flex items-center justify-center'>
        <div className="bg-white/80 rounded w-1/2 text-black p-5">
          <h1>Modal window</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. A sint expedita et recusandae delectus explicabo doloribus officia ea neque veritatis? Animi qui id minima ratione aliquid asperiores nesciunt expedita minus.</p>
        </div>
      </div>
    </div>
  )
}
