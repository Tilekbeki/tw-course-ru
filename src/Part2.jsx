export function Part2() {
    return (
        <div>
            <h1 className="text-center font-bold text-xl mt-10 after:content-['RED_GROUP'] after:block">Channe:</h1>
            <input type="text" placeholder="Enter email"
                    className="outline-0 border border-solid border-white/50
                    border-transparent transition-colors ease-in-out
            duration-300 focus:border-orange-400 block mx-auto px-3 py-1.5 rounded placeholder:text-blue-200"/>
                    <button className='rounded bg-orange-500 hover:bg-orange-400
            transition-colors ease-in-out
            duration-300 mt-10 mx-auto block
            px-2 border border-white/50 border-solid'>
                Click me
            </button>

        <div className="mx-auto flex items-center justify-center mt-10 w-30 h-30 bg-orange-400
            rounded shadow font-bold transition-colors duration-500 md:bg-blue-400
            lg:bg-purple-400 xl:bg-red-400 2xl:bg-green-400">ADAPTIVE</div>

        <div className="perspective-distant mt-10">
            <iframe 
                src="http://commondatorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" 
                className="mx-auto rounded shadow-2xl w-[90%] h-[90%] aspect-video rotate-x-40 rotate-z-20 transform-3d">
            </iframe>
        </div>
    </div>
    )
}
