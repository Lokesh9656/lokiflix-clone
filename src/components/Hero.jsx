
export default function Hero({movie}){
return(
<div className="h-[80vh] bg-cover bg-center flex items-end"
style={{backgroundImage:`url(${movie.poster})`}}>
<div className="bg-gradient-to-t from-black via-black/60 to-transparent p-8 w-full">
<h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
<p className="max-w-md text-sm mb-4">{movie.overview}</p>
<div className="space-x-3">
<button className="bg-white text-black px-4 py-2 rounded">▶ Play</button>
<button className="bg-gray-700 px-4 py-2 rounded">ℹ More Info</button>
</div>
</div></div>)}
