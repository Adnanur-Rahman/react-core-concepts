// export default function ToDo({task, isDone}) {
//     return(
//         <li>Task:</li>
//     )
    
// }
// conditional rendaring
// export default function ToDo({task, isDone, time=0}) {
// if(isDone){
//     return <li>Done: {task} Duration:{time}</li>
// }
// return <li>Not Done yet: {task}</li>

// }
// import './App.css';// for giving css
//ternary operator
export default function ToDo({task, isDone, time=0}) {
return isDone ? <li className='dev'>Done: {task} Duration:{time}</li> : <li className='dev'>Not Done yet: {task}</li>; 

}
// // if condition is true then show else not need to worrired: true &&
// export default function ToDo({task, isDone, time=0}) {
// return isDone && <li>Done: {task} Duration:{time}</li> : <li>Not Done yet: {task}</li>; 

// }
// // if condition is false then show else not need to worrired: false ||
// export default function ToDo({task, isDone, time=0}) {
// return isDone || <li>Done: {task} Duration:{time}</li> : <li>Not Done yet: {task}</li>; 

// }
//                  use variable:
// export default function ToDo({task, isDone, time}) {
// const displayTime= time ? time: time=0;
//let listItem;
// if(isDone){
//    listItem= <li>Done: {task} Duration:{displayTime}</li>;
// }
// else{
//     listItem= <li>Not Done yet: {task}</li>; 
// }

//     return listItem;

// }