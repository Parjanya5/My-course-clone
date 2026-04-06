const testimonials = [
  {
    name: "Saran Chen",
    role: "Senior Developer",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
    content:
      "This AI-powered development platform has completely transformed how we write and manage code. Productivity has improved significantly."
  },
  {
    name: "Marcus Rodriguez",
    role: "Tech Lead",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
    content:
      "The automated testing and debugging features are game-changers. We are delivering high-quality code much faster than before."
  },
  {
    name: "Emily Watson",
    role: "CTO",
    image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
    content:
      "Our development velocity increased by 300% after adopting this platform. It has streamlined our entire workflow."
  }
];

export default function Testmonials(){
    return(
    
            <section id="Textmonials" className="py-16 sm:py-20 px-10 sm:px-6  lg:px-8 relative">
                <div className="max-w-6xl mx-auto ">

                <div className="flex flex-col lg:flex-row items-start gap-8 sm:gap-12 lg:gap-16 ">
                    {/* Left side header   */}
                <div className="lg:w-1/2 w-full text-center lg:text-left">
                    <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 ">
                        What Developers are saying about us
                    </h2>
                    <p className="text-gray-400 text-base text-xl  sm:text-lg  max-w-2xl mx-auto ">
Everything you need to build, test, and deploy application with AI-powered development tools.
                    </p>
                </div>


                {/* Right side testmonials  */}
               <div className="lg:w-1/2 w-full ">
                  <div className="space-y-6 sm:space-y-8">
                    {testimonials.map((testimonial, index) => (
                    <div key={index} className="bg-slate-900/50 p-4 sm:p-6 backdrop-blur-sm border border-slate-800 rounded-xl sm:rounded-2xl">
                        <div className="flex items-start space-x-3 sm:space-x-4 ">
                            <div className="flex-shrink-0 ">
                                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-400
                                to-cyan-400 bg-clip-text text-transparent">
                                    "
                                </div>
                            </div>
                       
                             <div className="flex-grow">
                                 <p className="text-white text-base sm:text-lg leading-relaxed mb-3 sm:mb-4 ">{testimonial.content}</p>
                                 <div className="flex items-center space-x-2 sm:space-x-3">
                                    <img src={testimonial.image} alt={testimonial.name} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover" />
                                    <div>
                                        <h4 className="font-semibold text-white text-sm sm:text-base">{testimonial.name}</h4>
                                        <p className=" text-gray-400 text-xs sm:text-sm">{testimonial.role}</p>
                                    </div>
                                </div>
                             </div>

                        </div>
                    </div>

                    

                    ))}
                  </div>
               </div>

                </div>
                </div>
            </section>
        
    )
}