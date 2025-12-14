
export default function MovieRow({title,movies}){
return(
<div className="px-6 mb-8">
<h2 className="text-xl font-semibold mb-2">{title}</h2>
<div className="flex gap-4 overflow-x-auto">
{movies.map(m=>(
<div key={m.id} className="min-w-[160px] hover:scale-110 transition">
<img src={m.poster} className="rounded-lg"/>
<p className="text-sm mt-1">{m.title}</p>
</div>
))}
</div></div>)}
