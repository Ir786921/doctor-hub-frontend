import Register from "@/component/auth/register.auth";

export  default function registerPage() {
  return (
    <div className=" flex justify-between">
 
          {/* Left Side - 3D Objects */}
          <div className="w-1/2 bg-gradient-to-br from-teal-300 to-teal-400 p-12 flex flex-col justify-center relative overflow-hidden">
            {/* Logo */}
            <div className="absolute top-8 left-8">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <div className="w-8 h-8 bg-teal-400 rounded transform rotate-45"></div>
              </div>
            </div>

            <div className="text-white mb-8">
              <h2 className="text-2xl font-light mb-2">Find 3d Objects, Mockups</h2>
              <p className="text-lg font-light">and Illustrations here</p>
            </div>

            {/* 3D Objects Container */}
            <div className="relative flex-1 flex items-center justify-center">
              {/* Main Phone/Device */}
              <div className="relative z-10">
                <div className="w-32 h-48 bg-gradient-to-br from-gray-100 to-gray-300 rounded-3xl shadow-2xl transform rotate-12 relative">
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gray-400 rounded-full"></div>
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gray-400 rounded-full"></div>
                </div>
              </div>

              {/* Floating Elements */}
              {/* Pink Sphere */}
              <div className="absolute top-8 left-12 w-16 h-16 bg-gradient-to-br from-pink-300 to-pink-500 rounded-full shadow-xl opacity-90"></div>

              {/* Blue Crystal */}
              <div className="absolute top-16 right-8 w-12 h-16 bg-gradient-to-br from-blue-400 to-blue-600 transform rotate-45 shadow-xl opacity-90" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>

              {/* Teal Shape */}
              <div className="absolute bottom-12 left-8 w-20 h-12 bg-gradient-to-br from-teal-200 to-teal-400 rounded-full shadow-xl opacity-80 transform -rotate-12"></div>

              {/* White Sphere */}
              <div className="absolute bottom-8 right-12 w-12 h-12 bg-gradient-to-br from-white to-gray-200 rounded-full shadow-xl"></div>

              {/* Small Blue Element */}
              <div className="absolute top-1/2 right-16 w-8 h-8 bg-gradient-to-br from-blue-300 to-blue-500 rounded-full shadow-lg"></div>
            </div>
          </div>

       
     <div className=" w-1/2">
        <Register />
     </div>
    </div>
  );
}



