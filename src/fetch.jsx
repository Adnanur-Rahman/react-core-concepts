import { use } from "react"
// import './App.css'

export default function Fetch({fetchData}){
const data=use(fetchData);
return(
<div className="card">
<h3>Data: {data.length}</h3>
</div>
)
}