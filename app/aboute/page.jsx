import Link from 'next/link'
import React from 'react'

function page() {
  return (
    <div>
       <header className='w-100% h-28 bg-gray-900 flex'>
              <div className='w-1/3 h-full flex justify-center items-center '>
              <p className='text-3xl font-bold text-gray-950 text-shadow-[0_0_4px_white] hover:text-shadow-[0_0_6px_white] hover:text-gray-950 hover:text-4xl duration-700 '>teahyung</p>
              </div>
              <div className='w-1/3 h-full flex justify-center items-center space-x-5'>
              <Link  href={"(home)"} className='text-1xl text-white text-shadow-[0_0_4px_white] hover:text-gray-950 hover:text-shadow-[0_0_4px_white] hover:text-2xl duration-700'> v</Link>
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
            <div className='w-full h-[100vh] bg-gray-950 flex justify-center items-center space-x-25'> 
              <div className='w-1/4 h-100 rounded-2xl shadow-[0_0_5px_white] hover:shadow-[0_0_15px_white] duration-700'>
                  <img src="v1.jpg" alt="" className='w-full h-100 rounded-2xl shadow-[0_0_5px_white]'/>
              </div>
              <div className='w-1/3 h-100 rounded-2xl text-white'><p> I am  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Officia mollitia nobis doloremque, maxime omnis necessitatibus voluptates quia dolores.Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Officia mollitia nobis doloremque, maxime omnis necessitatibus voluptates quia dolores.Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Officia mollitia nobis doloremque, maxime omnis necessitatibus voluptates quia dolores.Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Officia mollitia nobis doloremque, maxime omnis necessitatibus voluptates quia dolores.Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Officia mollitia nobis doloremque, maxime omnis necessitatibus voluptates quia dolores.Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Officia mollitia nobis doloremque, maxime omnis necessitatibus voluptates quia dolores.</p></div>
              </div> 
              <div></div>
    </div>
  )
}

export default page
