
import {useState} from 'react';
import {movies} from './data/movies';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';

export default function App(){
const [search,setSearch]=useState("");
const filtered=movies.filter(m=>m.title.toLowerCase().includes(search.toLowerCase()));
const categories=[...new Set(filtered.map(m=>m.category))];
return(
<>
<Navbar onSearch={setSearch}/>
<div className="pt-16">
<Hero movie={filtered[0]||movies[0]}/>
{categories.map(cat=>(
<MovieRow key={cat} title={cat} movies={filtered.filter(m=>m.category===cat)}/>
))}
</div>
</>
)}
