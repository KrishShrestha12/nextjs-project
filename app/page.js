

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









    
    </>
  );
}
