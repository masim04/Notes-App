import React, { useState } from 'react'
import mewmew from './assets/mewmew.gif'
import pochacoo from './assets/pochacco.png'
import { X } from 'lucide-react'
const App = () => {

  const [Title, setTitle] = useState("")
  const [Notes, setNotes] = useState("")
  const [allNotes, setAllNotes] = useState([])


  const submitHandler = (e) => {
    const copyNotes = [...allNotes]
    copyNotes.push({Title, Notes})
    setAllNotes(copyNotes)
    e.preventDefault();
    setTitle("");
    setNotes("");
  }
  
  const deleteNote = (idx) => {
    const deleteN = [...allNotes]
    deleteN.splice(idx, 1)
    setAllNotes(deleteN)
  }

  return (
    <div className='lg:flex  bg-[#BFCFBb] text-[#344c3d] h-screen items-start w-full'>
        <form className='flex flex-col gap-4 p-10 lg:w-1/2' onSubmit={(e)=>submitHandler(e)}>
        <h2 className='text-4xl font-bold p-6 '>Notes App</h2>
        <input className="p-2 border-2 outline-none rounded-md" type="text" placeholder='Title' value={Title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className="p-2 border-2 outline-none rounded-md" placeholder='Take a note...' value={Notes} onChange={(e) => setNotes(e.target.value)}></textarea>
        <button className='bg-[#344c3d] active:bg-[#11120D] text-white rounded-full px-5 py-2'>Add Notes</button>
      </form>
      <img src={mewmew} alt="mewmew" className='w-32 h-32 absolute bottom-4 left-4'/>
      <div className='lg:w-1/2 lg:border-1-2 p-10 border-l border-[#11120D] h-full bg-[#BFCFBb] overflow-auto'>
        <h3 className='text-4xl font-bold'>Your Notes</h3>
        <img src={pochacoo} alt="pochacoo" className='w-20 h-20 absolute top-6 right-10'/>
        <div className='flex flex-wrap item-start justify-start gap-4 mt-6 h-full'>
          {allNotes.map(function(elem, idx){
             return <div key={idx} className='relative h-52 w-40 bg-cover rounded-xl text-[#565449] py-9 px-4 bg-[url(https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png)]'>
              <h4 onClick={()=>{
                deleteNote(idx);
              }}><X className="absolute top-6 right-2 text-[#565449]" /></h4>
              <h3 className='text-2xl leading-tight font-semibold'>{elem.Title}</h3>
              <p className='mt-2'>{elem.Notes}</p>
             </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App