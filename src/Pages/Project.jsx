import { ArrowUpRight } from 'lucide-react'; // npm i lucide-react
import { projects } from '../utils/Pojects';
import { Link } from 'react-router-dom';


const Project = () => {
  return (
    <section className="px-6 md:px-20 py-20 bg-[#0a101e] text-white" id="projects">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-semibold mb-4">Selected Projects</h2>
        <p className="text-gray-400 mb-16 md:mb-24 text-lg">
          Things I've built recently
        </p>

        <div className="space-y-20 md:space-y-32">
          {projects.map((project, index) => (
            <div
              key={project.id}
              data-scroll
              data-scroll-speed="0.5"
              className={`flex flex-col lg:flex-row gap-8 lg:gap-16 items-center ${
                index % 2 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2 group">
                <div className="relative overflow-hidden rounded-2xl bg-gray-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all duration-500" />
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2">
                <span className="text-yellow-400 text-sm font-mono">
                  0{index + 1} / 0{projects.length}
                </span>
                <h3 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6">
                  {project.desc}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-1.5 bg-gray-900 border border-gray-800 rounded-full text-sm text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-6">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white hover:text-yellow-400 transition-colors group/link"
                  >
                    <span className="font-medium">Live Demo</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group/link"
                  >
                    <span className="font-medium">Github</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Link to='/ViewProject'>
        <button className='ml-[120px] md:ml-[550px] bg-[#fdc700] text-black font-[600] m-3 mt-6 cursor-pointer active:scale-95 md:mt-10 border  px-7 py-2 rounded-[10px]'>View More Projects</button>
        </Link>
      </div>
    </section>
  );
};

export default Project;