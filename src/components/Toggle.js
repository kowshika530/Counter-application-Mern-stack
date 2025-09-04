import React,{useState} from 'react'
function Toggle() {
    const[isDark,setDark]=useState(false);
  return (
    <div style={{
        backgroundColor: isDark? '#222':'#fff',
        height:'100vh',
        textAlign:'center',
        padding:50
    }}>
      <h3 style={{color:isDark? '#fff':'#222'}}>{isDark? 'Dark theme ':'White theme'}</h3>
      <button onClick={()=> setDark(! isDark)} >Toggle Theme</button>
    </div>
  )
}
export default Toggle