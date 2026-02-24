import { useState } from "react";

const App = () => {
  const [Heading, setHeading] = useState('')
  const [Detail, setDetail] = useState('')
  const [task, settask] = useState([])

  const submitHandler=(e)=>{
    e.preventDefault();
    const CopyTask=[...task]
    CopyTask.push({Heading,Detail})
    settask(CopyTask)

    setDetail('')
    setHeading('')
  }

  const deleteNote = (idx)=>{
    const CopyTask=[...task];
    CopyTask.splice(idx,1)
    settask(CopyTask)
  }
  return (
    <div className="bg-gray-950 flex md:flex-row flex-col  text-white h-screen w-full">
        <div className=" px-6 py-3 w-1/2 h-screen md:border-r-2 border-b-2  ">
          <form  onSubmit={(e)=>{
              submitHandler(e)
            }} 
            className="flex flex-col gap-3">

            <h1 className="font-bold text-5xl m-4 mb-6">
              Add Notes
            </h1>
            <input className="border-2 px-4 py-2 rounded-2xl" 
              type="text" 
              value={Heading} 
              onChange={(e)=>{
                setHeading(e.target.value)
              }} 
              placeholder="Enter Note Heading"/>
            <textarea className="border-2 px-4 py-2 rounded-2xl h-40" 
              value={Detail} 
              onChange={(e)=>{
                setDetail(e.target.value)
              }} 
              placeholder="Enter the Details ">
            </textarea>
            <button className="border-2 rounded-2xl active:bg-blue-900 active:scale-90 bg-blue-600 h-12 text-2xl font-bold">
              Add
            </button>
          </form>
        </div>
        <div className="w-1/2 overflow-auto">
          <h1 className="font-bold text-5xl m-4 mb-6 ">Resent Notes</h1>
           <div className="flex flex-wrap">
            {
            task.map(function(elem,idx){
                return (
                 <div key={idx} className="bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] h-60 w-52 bg-cover rounded-2xl m-5 text-black flex flex-col justify-between">
                  <div><h1 className="font-bold text-3xl pt-7 pl-7">{elem.Heading}</h1>
                  <p className="m-5 leading-relaxed font-medium text-gray-800">{elem.Detail}</p></div>
                  <div>
                    <button onClick={()=>{
                      deleteNote(idx)
                    }} className="my-3 px-5 bg-red-600 mx-16 rounded text-white active:scale-90">Delete</button>
                  </div>
              </div>)
            })
           }
           </div>
        </div>
    </div>
  )
}

export default App