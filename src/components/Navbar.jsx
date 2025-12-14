
export default function Navbar({onSearch}){
return(
<div className="fixed top-0 w-full z-20 flex items-center justify-between px-6 py-3 bg-black/70 backdrop-blur">
<h1 className="text-2xl font-bold">LokiFlix</h1>
<input onChange={e=>onSearch(e.target.value)} placeholder="Search movies..."
className="bg-gray-800 px-3 py-1 rounded outline-none"/>
</div>
)}
