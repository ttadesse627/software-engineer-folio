import { Github } from 'lucide-react';

const projects = [
  {
    title: 'Baankii Moobaayilaa',
    description: 'Appilikeeshinii baankii moobaayilaa ammayyaa fi nageenyummaa isaa eeggate kan tajaajila baankii guutuu kennu.',
    imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e3128fdf-2163-445b-84e3-ee8903d85aa5/project-1-10v3y2i-1761822676264.webp',
    tags: ['React Native', 'TypeScript', 'Node.js'],
    githubUrl: '#',
  },
  {
    title: 'Daashboordii Daataa',
    description: 'Daashboordii daataa odeeffannoo fi gabaasaalee barbaachisoo ta\'an vizuwaalayizeeshiniin agarsiisu.',
    imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e3128fdf-2163-445b-84e3-ee8903d85aa5/project-2-ackot4n-1761822684018.webp',
    tags: ['React', 'Tailwind CSS', 'Chart.js'],
    githubUrl: '#',
  },
  {
    title: 'Suuqii Oomishaalee Aadaa',
    description: 'Wabsaayitii gurgurtaa oomishaalee aadaa fi harkaa, kan daldaltoota xixiqqaa deeggaru.',
    imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e3128fdf-2163-445b-84e3-ee8903d85aa5/project-3-u21950x-1761822693433.webp',
    tags: ['Next.js', 'Supabase', 'Stripe'],
    githubUrl: '#',
  },
];

const Projects = () => {
  return (
    <section id='projects' className='py-20 bg-[#081428]'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <h2 className='text-4xl font-bold text-center text-white mb-16'>
          Pirojektota <span className='text-cyan-400'>Koo</span>
        </h2>
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-10'>
          {projects.map((project) => (
            <div key={project.title} className='bg-[#0A192F] rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group'>
              <img src={project.imageUrl} alt={project.title} className='w-full h-56 object-cover' />
              <div className='p-6'>
                <h3 className='text-2xl font-bold text-white mb-2'>{project.title}</h3>
                <p className='text-gray-400 mb-4 h-24'>{project.description}</p>
                <div className='flex flex-wrap gap-2 mb-4'>
                  {project.tags.map((tag) => (
                    <span key={tag} className='bg-gray-800 text-cyan-400 text-xs font-semibold px-3 py-1 rounded-full'>
                      {tag}
                    </span>
                  ))}
                </div>
                <a href={project.githubUrl} target='_blank' rel='noopener noreferrer' className='text-cyan-400 hover:text-cyan-300 flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                  <span>Koodii ilaali</span>
                  <Github size={20} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;