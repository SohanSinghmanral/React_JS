{/* <div id ="parent">
    <div id ="child">
    <h1></h1>
        <h2></h>

    <div>
      <div id ="child2">
    <h1></h1>
        <h2></h>

    <div>
    </div> 
    */}


// const heading = 
// React.createElement("h1", {
//     id:"heading",xyz:"abc"
// }, "Msh dfdfdf");
const heading = React.createElement("div",{id:"parent"},[React.createElement("div",{id:"child"},[React.createElement("h1",{},"jjjjjj"),React.createElement("h2",{},"h2 tag")]),React.createElement("div",{id:"child2"},[React.createElement("h1",{},"jjjjjj"),React.createElement("h2",{},"h2 tag")])])

const root = ReactDOM.createRoot(document.getElementById("root"));
console.log(heading ,"555")
root.render(heading)