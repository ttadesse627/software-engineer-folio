const Hero = () => {
  return (
    <section
      id='home'
      className='relative h-screen flex items-center justify-center text-center bg-cover bg-center'
      style={{ backgroundImage: 'url(https://storage.googleapis.com/dala-prod-public-storage/generated-images/e3128fdf-2163-445b-84e3-ee8903d85aa5/hero-background-3rlcdrs-1761822665850.webp)' }}
    >
      <div className='absolute inset-0 bg-black opacity-60'></div>
      <div className='relative z-10 max-w-4xl mx-auto px-4'>
        <h1 className='text-5xl md:text-7xl font-bold text-white leading-tight mb-4'>
          Baga Nagaan Dhuftan Gara Poortifooliyoo Koo
        </h1>
        <p className='text-cyan-400 text-2xl md:text-3xl font-semibold mb-2'>Jamiil Hassan</p>
        <p className='text-xl md:text-2xl text-gray-200 mb-8'>Injinar Sooftiweerii</p>
        <a
          href='#contact'
          className='bg-cyan-500 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-cyan-600 transition-all duration-300 transform hover:scale-105'
        >
          Na Qunnamii
        </a>
      </div>
    </section>
  );
};

export default Hero;