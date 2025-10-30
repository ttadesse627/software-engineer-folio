import { Briefcase, Code, Users } from 'lucide-react';

const About = () => {
  const skills = ['React', 'TypeScript', 'Node.js', 'Next.js', 'Tailwind CSS', 'Supabase', 'Docker', 'Figma'];

  return (
    <section id='about' className='py-20 bg-[#0A192F]'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <h2 className='text-4xl font-bold text-center text-white mb-12'>
          Waa'ee <span className='text-cyan-400'>Koo</span>
        </h2>
        <div className='grid md:grid-cols-2 gap-16 items-center'>
          <div className='space-y-6'>
            <p className='text-lg text-gray-300 leading-relaxed'>
              An Jamiil Hassan, injinar sooftiweerii Addis Ababa, Ethiopia jiraadhu. Ani wabsaayitii fi appilikeeshinii moobaayilaa ammayyaa, saffisaa fi fayyadamuuf salphaa ta'an uumuuf fedhii guddaa qaba. Guddina teeknooloojii yeroo yeroon dhufu hordofuun fi ogummaa koo guyyaa guyyaan fooyyessuun na gammachiisa.
            </p>
            <p className='text-lg text-gray-300 leading-relaxed'>
              Pirojektota adda addaa irratti hojjechuun muuxannoo gaarii horadheera. Dandeettii koo fayyadamee rakkoolee furuu fi bu'aa gaarii fiduuf yeroo hunda qophiidha.
            </p>
            <div className='flex space-x-8 mt-8'>
                <div className='flex items-center space-x-2'>
                    <Briefcase className='text-cyan-400' size={24}/>
                    <span className='font-semibold'>Muuxannoo Waggaa 5+</span>
                </div>
                 <div className='flex items-center space-x-2'>
                    <Users className='text-cyan-400' size={24}/>
                    <span className='font-semibold'>Pirojektii 20+</span>
                </div>
            </div>
          </div>
          <div>
            <h3 className='text-2xl font-semibold text-white mb-6'>Dandeettiiwwan Teeknikaa</h3>
            <div className='flex flex-wrap gap-3'>
              {skills.map((skill) => (
                <span
                  key={skill}
                  className='bg-gray-800 text-cyan-400 font-medium px-4 py-2 rounded-full text-sm'
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;