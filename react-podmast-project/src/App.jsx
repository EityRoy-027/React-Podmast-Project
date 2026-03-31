import { useState } from "react"

function App() {

const [clicked,setClicked] = useState(false);
function SignupBtn(){
  setClicked(true);
}

  return (
    <>
      <div className="h-screen flex flex-col bg-gray-100 relative">

        {/* Navbar */}
        <div className="w-full h-[100px] pt-8 flex flex-col">
          <div className="w-full flex justify-around items-center">
            
            <div className="text-xl font-semibold">Prodmast</div>

            <div className="flex gap-12 text-gray-600">
              <a href="#">Home</a>
              <a href="#">About</a>
              <a href="#">Services</a>
              <a href="#">Contact</a>
            </div>

            <div>
              <button onClick={SignupBtn} className="w-[110px] h-[42px] bg-teal-900 rounded-3xl text-white">
                Sign Up
              </button>
            </div>

          </div>
        </div>

       
        <div className="flex flex-col items-center text-center gap-6 mt-10">

          <h1 className="text-5xl font-bold leading-tight">
            The Future of Manufacturing <br />
            with <span className="text-teal-700">Latest Technology</span>
          </h1>

          <p className="text-gray-500">
            Expert tech to elevate your manufacturing. Let's take your business further.
          </p>

          <div className="flex gap-4 mt-4">
            <button className="px-6 py-3 bg-teal-800 text-white rounded-3xl">
              Get Started
            </button>
            <button className="px-6 py-3 bg-white border rounded-3xl">
              Try Demo
            </button>
          </div>

          <div className="text-yellow-500 mt-2">
            ⭐⭐⭐⭐⭐ <span className="text-black ml-2">5.0</span>
            <div className="text-gray-500 text-sm">from 80+ reviews</div>
          </div>

        </div>

       
        <div className="flex justify-center items-end gap-6 mt-16 px-10">

         
          <div className="w-[200px] h-[250px] bg-gray-300 rounded-2xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc" 
              className="w-full h-full object-cover"
            />
          </div>

     
          <div className="w-[180px] h-[180px] bg-teal-900 text-white rounded-2xl flex flex-col justify-center items-center">
            <h2 className="text-3xl font-bold">100+</h2>
            <p className="text-center text-sm mt-2">
              Our Esteemed Clients and Partners
            </p>
          </div>

          <div className="w-[220px] h-[180px] bg-white rounded-2xl flex flex-col justify-center items-center shadow">
            <p className="text-gray-500 text-sm">Total Projects</p>
            <h2 className="text-3xl font-bold">1951+</h2>
            <p className="text-green-500 text-sm">
              Increase of 126 this month
            </p>
          </div>

          
          <div className="w-[180px] h-[180px] bg-green-200 rounded-2xl flex flex-col justify-center items-center">
            <h2 className="text-3xl font-bold">6+</h2>
            <p className="text-center text-sm mt-2">
              Years of Dedicated Service
            </p>
          </div>

          <div className="w-[200px] h-[220px] bg-teal-800 text-white rounded-2xl flex flex-col justify-center items-center text-center px-4">
            <p>
              Achieve Optimal Efficiency and Boost Productivity
            </p>
          </div>

        </div>


      <div className={`w-full h-[500px] flex justify-center items-center ${clicked? 'block' : 'hidden'} absolute`}>

      <div className="w-[600px] h-[500px] bg-gray-100 flex flex-col justify-center items-center gap-10 p-8 rounded-xl mt-4">


     <div className="w-full"><input className="w-full h-[65px] rounded-md pl-2 border-1 border-gray-400" placeholder="Enter Name" type="text" /></div>
     <div className="w-full"><input className="w-full h-[65px] rounded-md pl-2 border-1 border-gray-400" placeholder="Enter Email Address" type="text" /></div>
     <div className="w-full"><input className="w-full h-[65px] rounded-md pl-2 border-1 border-gray-400" placeholder="Enter Password" type="text" /></div>

      </div>

      </div>



      </div>
    </>
  )
}

export default App