import React from 'react'
import shop from './assets/shop.png'

import {google} from "react-icons/fa6"
export const App = () => {
  
  return (


/* <div className="w-screen h-screen p-4 flex items-center justify-center bg-[#ffffcc]">
  
  <div className="grid grid-cols-3 grid-rows-3 gap-2 w-full max-w-md aspect-square">
    
    <div className="border rounded-3xl flex items-center justify-center">
      <input type="button" className='cursor-pointer h-full w-full' value="first" onClick={handleChange}></input>
    </div>
    <div className="border rounded-3xl flex items-center justify-center">
      <input type="button" className='cursor-pointer h-full w-full'></input></div>
    <div className="border rounded-3xl flex items-center justify-center">
      <input type="button" className='cursor-pointer h-full w-full'></input></div>
    <div className="border rounded-3xl flex items-center justify-center">
      <input type="button" className='cursor-pointer h-full w-full'></input></div>
    <div className="border rounded-3xl flex items-center justify-center">
      <input type="button" className='cursor-pointer h-full w-full'></input></div>
    <div className="border rounded-3xl flex items-center justify-center">
      <input type="button" className='cursor-pointer h-full w-full'></input></div>
    <div className="border rounded-3xl flex items-center justify-center">
      <input type="button" className='cursor-pointer h-full w-full'></input></div>
    <div className="border rounded-3xl flex items-center justify-center">
      <input type="button" className='cursor-pointer h-full w-full'></input></div>
    <div className="border rounded-3xl flex items-center justify-center">
      <input type="button" className='cursor-pointer h-full w-full'></input></div>

  </div>

</div> */



<div className='min-h-screen w-full border border-red flex items-center justify-center flex-col gap-6 '>
  <div className='border-[5px] border-[#008000] rounded-[15px] h-auto w-auto'>
{/* <div className="min-h-screen p-3xl border rounded-3xl flex flex-col items-center justify-center gap-10 "> */}
  <div className='m-[5px] flex justify-center items-center'>
    {/*logo and name */}
<img src={shop} className='w-[140px] h-[80px]'/>
<h1 className='font-serif font-bold text-3xl'>SHOPIFY</h1>
  </div>
  
  <div className='flex flex-col justify-center'>
    <h1>Enter your mail</h1>
<input  className=" border box-border rounded-xl m-[3px] pl-[8px] pr-[8px] text-right" type='text'placeholder='@gmail.com'></input>
  </div>


<div className='flex flex-col justify-center'>
  <h1>Enter Password</h1>
  <input className="pl-[8px]  border box-border m-[3px] rounded-xl"  type='password'></input>
</div>
<div className='flex flex-col items-center'>
  <h1>or Continue using</h1>
</div>
<div className='flex flex-row m-[8px] gap-[10px]' >
<p className='border cursor-pointer rounded-[8px] w-[90px] h-[50px] flex justify-center items-center' ><span className="material-symbols-outlined text-base"  >
mail
</span></p>
<p className='border cursor-pointer rounded-[8px] w-[90px] h-[50px] '>
  <FontAwesomeIcon icon={byPrefixAndName.fab['google']} />
</p>
<p className='border cursor-pointer rounded-[8px] w-[90px] h-[50px] '></p>
</div>
</div>

</div>


)}



// 
// className=' w-full h-full flex flex-row flex-nowrap justify-center content-center  '
// className="p-5000 flex-row justify-center content-center  "