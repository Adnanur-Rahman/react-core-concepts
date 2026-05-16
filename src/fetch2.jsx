import { use } from "react"
// import './App.css'

export default function Fetch2({fetchPromise2}){
const data2=use(fetchPromise2);
return(
<div className="card">
<h3>Data: {data2.length}</h3>

</div>
)

}