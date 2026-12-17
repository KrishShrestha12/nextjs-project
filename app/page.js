

export default function Home() {
  return (
    <>

    <nav className="bg-gray-800 w-full py-4 px-6 flex justify-between items-center">

      <h1 className="text-2xl font-bold text-cyan-500"> 
        Krish
      </h1>


<div className="flex gap-8    ">
      <a href="Home" className="text-white hover:text-cyan-500"> Home </a>
      <a href="About" className="text-white hover:text-cyan-500"> About </a>
      <a href="Projects" className="text-white hover:text-cyan-500"> Projects </a>
      <a href="Contact" className="text-white hover:text-cyan-500"> Contact </a>  
      <a href="Achievements" className="text-white hover:text-cyan-500"> Achievements </a>
      <a href="Skills" className="text-white hover:text-red-500"> Skills </a>
        </div>
      </nav>

   
   
   
   
   
   
   
   
   
    <div className="flex min-h-screen flex-col  justify-center  bg-black items-start px-6 gap-">
   
    

    <h1 className="text-2xl font-bold underline text-red-500   ">
      Hi, I'M Krish Shrestha
    </h1>

    <h2  className="text-xl font-semibold text-white mt-4 ">
      Beginner Frontend Developer
    </h2>

<p className="text-lg text-white mt-4 max-w-xl leading-relaxed">
  I am learning web development and exploring new technologies to enhance my skills. I am passionate about creating user-friendly and visually appealing web applications.
</p>
        <p className="text-lg text-white mt-4">
  
</p>  
    </div>



<div id="about" className="bg-gray-900 text-white py-20 px-10">

  <h1 className="text-3xl font-bold text-cyan-500 mb-6">
    About Me
  </h1>

  <p className="text-lg text-gray-300 max-w-2xl leading-relaxed">
    Hello! I'm Krish Shrestha. I'm a beginner frontend developer
    passionate about learning web development. I enjoy creating
    websites and exploring new technologies. My goal is to become
    a skilled web developer.
  </p>

</div>


<div id="projects" className="bg-gray-800 text-white  py-20 px-10 flex flex-col items-center">
  <h2 className="text-3xl font-bold text-cyan-500 mb-4">My Projects</h2>
  <p>Here are my projects.</p>

  <h3 className="text-xl font-bold mb-3 mt-4">
  Luxury Cars Showcase
</h3>

<p className="text-gray-400">
  A car showcase website created using HTML and CSS.
</p>


</div>




<div id="achievements" className="bg-gray-900 text-white py-20 px-10 flex flex-col items-center">

 
  <h2 className="text-3xl font-bold text-cyan-500 mb-4">My Achievements</h2>
  
  <p>Here are some of my achievements.</p>

 <div className="flex flex-4 gap-4 mt-6">
    <div className="bg-gray-800 p-6 rounded-xl mt-4 hover:bg-gray-700 transition hover:w-125 duration-300">

      <h3 className="text-xl font-bold text-cyan-400 mb-3">
        3-Month Training Certificate
      </h3>

      <p className="text-grey-400">
        Successfully completed a 3-month training.
      </p>
    </div>

    <div className="bg-gray-800 p-6 rounded-xl mt-4 w-105 hover:bg-gray-700 hover:w-125 transition duration-300 ">
      
      <h3 className="text-xl font-bold text-cyan-400 mb-3">   
        Web Development Training 
        </h3>

        <p>
          Currently undergoing web development training to enhance my skills and knowledge in frontend development.
        </p>
    </div>

    <div className="bg-gray-800 p-6 rounded-xl mt-4 w-105 hover:bg-gray-700 hover:w-125 transition duration-300 ">

      <h3 className="text-xl font-bold text-cyan-400 mb-3">
        Sports & Leadership
      </h3>

      <p className="text-grey-400">
        Served as captain of my college cricket team, developing teamwork and leadership skills while leading the team and also communication skills.
      </p>
    </div>

    
    <div className="bg-gray-800 p-6 rounded-xl mt-4 w-105 hover:bg-gray-700 hover:w-125  transition duration-300">
      <h3 className="text-xl font-bold text-cyan-400 mb-3">
        Business & Entrepreneurship
      </h3>

      <p className= "text-gray-300">
        Building and managing my own perfume business, Lavender Dreams, Learning about barnding, product presentation and customer communication.
      </p>
    </div>
  </div>
  

</div>



<div id="Skills" classsName="bg-black text-white py-20 px-10 flex flex-col items-center"> 

  <h2 className="text3xl font-bold text-cyan-500 mb-6">
    My Skills
  </h2>

<p>
  Technologies I'm learning and working with.
</p>

</div>

    
    </>
  );
}
