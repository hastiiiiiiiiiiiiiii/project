
import Link from 'next/link'
import React from 'react'

function page() {
  return (
    <div>
      <header className='w-100% h-28 bg-mauve-900 flex'>
        <div className='w-1/3 h-full flex justify-center items-center '>
        <p className='text-3xl font-bold text-gray-950 text-shadow-[0_0_4px_white] hover:text-shadow-[0_0_6px_white] hover:text-gray-950 hover:text-4xl duration-700 '>teahyung🎻</p>
        </div>
        <div className='w-1/3 h-full flex justify-center items-center space-x-5'>
        <Link href={"abute"} className='text-1xl text-white text-shadow-[0_0_4px_white] hover:text-gray-950 hover:text-shadow-[0_0_4px_white] hover:text-2xl duration-700'>Kook</Link>
        <Link href={"#"} className='text-1xl text-white text-shadow-[0_0_4px_white] hover:text-gray-950 hover:text-shadow-[0_0_4px_white] hover:text-2xl duration-700'>Shuga</Link>
        <Link href={"#"} className='text-1xl text-white text-shadow-[0_0_4px_white] hover:text-gray-950 hover:text-shadow-[0_0_4px_white] hover:text-2xl duration-700'>Jimin</Link>
        <Link href={"#"} className='text-1xl text-white text-shadow-[0_0_4px_white] hover:text-gray-950 hover:text-shadow-[0_0_4px_white] hover:text-2xl duration-700'>Jhope</Link>
        <Link href={"#"} className='text-1xl text-white text-shadow-[0_0_4px_white] hover:text-gray-950 hover:text-shadow-[0_0_4px_white] hover:text-2xl duration-700'>Jin</Link>
        <Link href={"#"} className='text-1xl text-white text-shadow-[0_0_4px_white] hover:text-gray-950 hover:text-shadow-[0_0_4px_white] hover:text-2xl duration-700'>Namjoon</Link>
        </div>
        <div className='w-1/3 h-full flex justify-center items-center'>
        <button className='bg-gray-950 shadow-[0_0_3px_white] hover:shadow-[0_0_10px_white] duration-700 rounded-full text-white px-3 py-1 text-xl hover:text-shadow-[0_0_4px_white]'>sing up</button>
        </div>
      </header>
      <div className='w-full h-[100vh] bg-black flex justify-center items-center space-x-25'> 
        <div className='w-1/4 h-100 rounded-2xl shadow-[0_0_5px_white] hover:shadow-[0_0_15px_white] duration-700 mt-10'>
            <img src="25.jpg" alt="" className='w-full h-100 rounded-2xl shadow-[0_0_5px_white]'/>
        </div>
        <div className='w-1/3 h-100 rounded-2xl text-white '><p> BTS, an acronym of Bangtan Sonyeondan or “Beyond the Scene,” is a Grammy-nominated South Korean group that has 
          been capturing the hearts of millions of fans globally since its debut in June 2013.The members of BTS are RM, Jin, SUGA, j-hope, Jimin,
           V, and Jung Kook. Gaining recognition for their authentic and self-produced music, top-notch performances, and the way they interact with 
           their fans, BTS has established themselves as “21st century Pop Icons” breaking countless world records. While imparting a positive 
           influence through activities such as the LOVE MYSELF campaign and the UN ‘Speak Yourself’ speech, the band has mobilized millions of fans across the world (named ARMY), 
           collected four No. 1 songs in a span of 9 months, performed multiple sold-out stadium shows across the world, and been named TIME’s Entertainer of the Year 2020. BTS has
            been nominated for Best Pop Duo/Group Performance for the 63rd Grammy Awards and recognized with numerous prestigious awards like the Billboard Music Awards, American 
            Music Awards and MTV Video Music Awards.</p></div>
        </div> 
        <div className='w-full h-0.25 bg-white shadow-[0_0_5px_white] flex justify-center items-center text-3xl text-white text-shadow-[0_0_4px_white]'><p>The Albums🎤</p></div>
         <div className='w-full h-[100vh] bg-black flex justify-center items-center'>
          <div className='w-3xl h-96 flex justify-center items-center'> 
            <div className='w-1/4 h-full'><div className='w-full h-1/2 '>
            <div className=' flex justify-center items-center '>
            <div className='w-30 h-45 bg-white shadow-[0_0_5px_white] rounded-2xl mt-1.5 hover:shadow-[0_0_10px_white] duration-700'><img src="arirang.jpeg" alt=""  className='rounded-2xl'/><p className='ml-6'><b> ARIRANG</b><p className='ml-5'>2026</p></p></div></div>
            <div className=' flex justify-center items-center'>
            <div className='w-30 h-45 bg-white shadow-[0_0_5px_white] rounded-2xl mt-3 hover:shadow-[0_0_10px_white] duration-700 '><img src="BE.jpeg" alt=""  className='rounded-2xl'/><p className='ml-12'><b>BE</b><p className='ml-0'>2020</p></p></div></div>
            </div></div>
            <div className='w-1/4 h-full'><div className='w-full h-1/2 '>
            <div className=' flex justify-center items-center '>
            <div className='w-30 h-45 bg-white shadow-[0_0_5px_white] rounded-2xl mt-1.5 hover:shadow-[0_0_10px_white] duration-700'><img src="Wake Up.jpeg" alt=""  className='rounded-2xl'/><p className='ml-6 '><b> Wake Up</b><p className='ml-5'>2014</p></p></div></div>
            <div className=' flex justify-center items-center'>
            <div className='w-30 h-45 bg-white shadow-[0_0_5px_white] rounded-2xl mt-3 hover:shadow-[0_0_10px_white] duration-700'><img src="Face Yourself.jpeg" alt=""  className='rounded-2xl'/><p className='ml-3 '><b>FaceYourself</b><p className='ml-7'>2018</p></p></div></div>
            </div></div>
            <div className='w-1/4 h-full'><div className='w-full h-1/2 '>
            <div className=' flex justify-center items-center '>
            <div className='w-30 h-45 bg-white shadow-[0_0_5px_white] rounded-2xl mt-1.5 hover:shadow-[0_0_10px_white] duration-700'><img src="Wings.jpeg" alt=""  className='rounded-2xl'/><p className='ml-9'><b> Wings</b><p className='ml-2'>2016</p></p></div></div>
            <div className=' flex justify-center items-center'>
            <div className='w-30 h-45 bg-white shadow-[0_0_5px_white] rounded-2xl mt-3 hover:shadow-[0_0_10px_white] duration-700'><img src="Map of the Soul 7.jpeg" alt=""  className='rounded-2xl'/><p className='ml-4.5'><b>Map Soul:7</b><p className='ml-6.5'>2020</p></p></div></div>
            </div></div>
            <div className='w-1/4 h-full'><div className='w-full h-1/2 '>
            <div className=' flex justify-center items-center '>
            <div className='w-30 h-45 bg-white shadow-[0_0_5px_white] rounded-2xl mt-1.5 hover:shadow-[0_0_10px_white] duration-700'><img src="Dark & Wild.jpeg" alt=""  className='rounded-2xl'/><p className='ml-4'><b>Dark & Wild</b><p className='ml-7'>2014</p></p></div></div>
            <div className=' flex justify-center items-center'>
            <div className='w-30 h-45 bg-white shadow-[0_0_5px_white] rounded-2xl mt-3 hover:shadow-[0_0_10px_white] duration-700'><img src="Love Yourself Tear.jpeg" alt=""  className='rounded-2xl'/><p className='ml-3'><b>LoveYourself</b><p className='ml-7.5'>2018</p></p></div></div>
            </div></div>
          </div>
         </div>
         <div className='w-full h-0.25 bg-white shadow-[0_0_5px_white] flex justify-center items-center text-3xl text-white text-shadow-[0_0_4px_white]'><p>Buy A Ticket🎶</p></div>
         <div className='w-full h-[100vh] bg-black flex justify-center items-center'>
          <div className='w-full h-full'>
            <div className='flex justify-center items-center'>
          <div className='w-[200px] h-[200px] shadow-[0_0_15px_white] rounded-full  mt-23'><img src="17.jpg" alt="" className='w-[200px] h-[200px] rounded-full hover:shadow-[0_0_15px_white] duration-700'/><p className='mt-2.5 text-white ml-5 text-shadow-[0_0_2px_white] hover:text-shadow-[0_0_6px_white] duration-700'><b> Dark & Wild(⊙⊝⊜)</b> <br /><button className=' ml-11 text-shadow-[0_0_3px_white]'><b> Book </b></button></p></div>
          <div className='w-[200px] h-[200px] shadow-[0_0_15px_white] rounded-full ml-90 mt-23'><img src="23.jpg" alt="" className='w-[200px] h-[200px] rounded-full hover:shadow-[0_0_15px_white] duration-700'/><p className='mt-2.5 text-white ml-8 text-shadow-[0_0_2px_white] hover:text-shadow-[0_0_6px_white] duration-700'><b> Wake Up(⊙⊝⊜)</b> <br /><button className=' ml-11 text-shadow-[0_0_3px_white]'><b> Book </b></button></p></div>
          </div>
          <div className='flex justify-center items-center'>
          <div className='w-[250px] h-[250px] shadow-[0_0_15px_white] rounded-full'><img src="3.jpg" alt="" className='w-[250px] h-[250px] rounded-full hover:shadow-[0_0_15px_white] duration-700'/><p className='mt-2.5 text-white ml-13 text-shadow-[0_0_2px_white] hover:text-shadow-[0_0_6px_white] duration-700'><b> ARIRANG(⊙⊝⊜)</b> <br /><button className=' ml-11 text-shadow-[0_0_3px_white]'><b> Book </b></button></p></div>
          </div>
          </div>
         </div>
         <div className='w-full h-0.25 bg-white shadow-[0_0_5px_white] flex justify-center items-center text-3xl text-white text-shadow-[0_0_4px_white]'><p className='text-white'>🎻🎼</p></div>
         <div className='w-full h-[250px] bg-black flex justify-center items-center'>
          <div className='w-3xl h-35 shadow-[0_0_10px_white] rounded-2xl flex justify-center items-center '><p className='ml-2.5  text-shadow-[0_0_2px_white]'><p className='text-2xl  text-shadow-[0_0_5px_white] flex justify-center'><b>BTS</b></p><p>BTS, an acronym of Bangtan Sonyeondan or “Beyond the Scene,” is a <br />Grammy-nominated South Korean group that has been capturing the <br /> hearts of millions of fans globally since its debut in June 2013. <br />The members of BTS are RM, Jin, SUGA, j-hope, Jimin, V, and Jung Kook.</p></p></div>
         </div>
    </div>
  )
}

export default page
