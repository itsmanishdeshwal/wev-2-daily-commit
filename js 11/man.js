// const textinput=document.getElementById("myInput")
// textinput.addEventListener("change",(event)=>{
//     //   //here event is targating the entire
//  element object node and event.targeting is
// targeting the particular element.
// //    event.preventDefault()
// //    console.log(event.target.value);
// //})

const form=document.getElementById("formInput")
const textInput=document.getElementBy("myInput")
const courseInput=document.getElementBy("course")
const output=document.getElement("output")



form.addEventListener("submit",(event)=>{
    event.preventDefault();

    //  to get the user input value
    const name=textInput.value
    const course=courseInput.value
    console.log(name);
    

    // put the name and course value inside the
    outputbox
    output.innerText=name+ " " + course
})