// import './App.css';
export default function Children({object}){
return(
<div className='dev'>

{/* <li className='dev'>{object.no} child: {object.name} age: {object.age}</li> */}
<h5>{object.no} child</h5>
<h4> {object.name}</h4>
<p>{object.age}</p>
</div>

)

}