import { useState } from 'react';
import { toast } from 'sonner';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !email || !message) {
        toast.error('Maaloo iddoo duwwaa hin dhiisinaa!');
        return;
    }
    // Simulate form submission
    toast.success('Galatoomaa! Ergaan keessan ergameera.');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id='contact' className='py-20 bg-[#0A192F]'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <h2 className='text-4xl font-bold text-center text-white mb-12'>
          Na <span className='text-cyan-400'>Qunnami</span>
        </h2>
        <div className='max-w-2xl mx-auto'>
          <form onSubmit={handleSubmit} className='space-y-6'>
            <div>
              <label htmlFor='name' className='block text-lg font-medium text-gray-300 mb-2'>Maqaa</label>
              <input
                type='text'
                id='name'
                value={name}
                onChange={(e) => setName(e.target.value)}
                className='w-full bg-gray-800 border border-gray-700 rounded-md py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500'
              />
            </div>
            <div>
              <label htmlFor='email' className='block text-lg font-medium text-gray-300 mb-2'>Email</label>
              <input
                type='email'
                id='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className='w-full bg-gray-800 border border-gray-700 rounded-md py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500'
              />
            </div>
            <div>
              <label htmlFor='message' className='block text-lg font-medium text-gray-300 mb-2'>Ergaa</label>
              <textarea
                id='message'
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className='w-full bg-gray-800 border border-gray-700 rounded-md py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500'
              ></textarea>
            </div>
            <div className='text-center'>
              <button
                type='submit'
                className='bg-cyan-500 text-white font-bold py-3 px-12 rounded-full text-lg hover:bg-cyan-600 transition-all duration-300 transform hover:scale-105'
              >
                Ergaa Ergi
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;