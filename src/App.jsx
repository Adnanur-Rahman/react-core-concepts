
import './App.css'
import ToDo from './todo';
import IslamicName from './islamic_name';
import Children from './children' 
import TajweeCounter from './tajweeCounter'
import Fetch from './fetch';
import { Suspense } from 'react';
import Fetch2 from './fetch2';

const fetchData=fetch('https://jsonplaceholder.typicode.com/users').then(res=>res.json());

const fetchData2=async()=>{
const res= await fetch('https://jsonplaceholder.typicode.com/users');
return res.json();
}

function App() {

const fetchPromise2 = fetchData2();//forgetable line. funtion is assign to another variable so that data is passed in the variable. 

  const time=50; // for sending variable to as a parameter
  const islamicName=['Afnan', 'Abdullah', 'Mohammad', 'Ali']
  const children=[
    {no:1, name: 'Afnan', age: '7 month'},
    {no:2, name: 'Abdullah', age: '5 month'},
    {no:3, name: 'Mohammad', age: '3 month'},
    {no:4, name: 'Ali', age: '1 month'}
  ];
  // onclick handeler --> array function
  const clickHandaler=()=>{
    alert("clickHandaler Clicked")
  }
  // passing value through handeler
  const clickHandaler2=(num)=>{
     num=num+2;
    alert(`clickHandaler Clicked"  ${num}`);
  }

  return (
    <>
     <h1>Basic react</h1>
     <Developer name="Adnan" tech="React"></Developer>
    <Developer2 name="Afnan" ></Developer2>
    <ToDo task="React" isDone={true} time={time}></ToDo>
    <ToDo task="js" isDone={true}></ToDo>
    <ToDo  task="Take a shower" isDone={false}></ToDo>
   
   <h3>using Array</h3>
   {
    islamicName.map(name => <IslamicName  IslamicName={name}></IslamicName>)
   }
   <h3>using Object</h3>
   {
    children.map(obj=> <Children key={obj.no} object={obj}></Children>)
   }
   <TajweeCounter></TajweeCounter>
   <Suspense fallback={<h3>Loading. . . . . . . . . . </h3>}>
    <Fetch fetchData={fetchData}></Fetch>
   </Suspense>
   <Suspense fallback={<h3>Loading 2 . . . . . . . . . . </h3>}>
    <Fetch2 fetchPromise2={fetchPromise2}></Fetch2>
   </Suspense>
   </>
  )
}

function Developer(props) {
  const age=24;
  const devolperStyle={
    border:'2px solid black',
    color:'green',
    backgroundColor:'white'
  }
  return(
    // inline style > css file style [priority based]
    <div>
      <h3 className='dev' style={devolperStyle}>developer:{props.name} {age}</h3>
      <p style={{
        border:'2px solid black',
         color:'green',
    backgroundColor:'white'}}> Technology: {props.tech} </p>
    </div>


  )
}
// using destructuring 
function Developer2({name,tech='Python'}) { //if there is nothing to pass then default value will be executed
  const age=24;
  const devolperStyle={
    border:'2px solid black',
    color:'green',
    backgroundColor:'white'
  }
  return(
    <div>
      <h3 className='dev' style={devolperStyle}>developer:{name} {age}</h3>
      <p style={{
        border:'2px solid black',
         color:'green',
    backgroundColor:'white'}}> Technology: {tech} </p>
    </div>


  )
}


export default App


