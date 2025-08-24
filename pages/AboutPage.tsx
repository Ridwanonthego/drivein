import React from 'react';
import PageContainer from '../components/PageContainer';

const AboutPage: React.FC = () => {
  return (
    <PageContainer>
      <div className="text-center">
        <h1 className="text-7xl font-display text-brand-blue" style={{ WebkitTextStroke: '2px #2E2E2E' }}>Meet Matt & Lauren</h1>
        <p className="mt-4 text-2xl font-sans font-semibold text-brand-text">The owners of Shankweiler’s Drive-In Theatre</p>
      </div>

      <div className="mt-12 space-y-16">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-1">
            <div className="duotone-wrapper">
              <img src="https://images.squarespace-cdn.com/content/v1/6313ece0bd58de6ba038e135/4bbb9138-7fec-41c6-980c-65ae09d6c1e8/ProjectorMatt.jpg" alt="Matt" className="w-full h-auto object-cover"/>
            </div>
          </div>
          <div className="md:col-span-2 border-4 border-brand-text shadow-hard p-8">
            <h2 className="text-5xl font-display text-brand-red">Matt McClanahan</h2>
            <p className="mt-4 text-brand-text leading-relaxed text-lg">
              Matt has always known that he wanted to work in the movie industry. He earned a filmmaking degree from Temple University and has produced numerous independent films. After becoming fascinated by independent arthouse theaters, his focus shifted toward the exhibition industry. In 2014, Matt helped revive the Mahoning Drive-In Theater, and in 2019, he co-founded The Moving Picture Cinema (TMPC). In 2022, Matt and his partner, Lauren, purchased Shankweiler’s Drive-In Theatre. He has quickly established himself as an expert in the drive-in industry.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2 border-4 border-brand-text shadow-hard p-8 md:order-1">
            <h2 className="text-5xl font-display text-brand-blue">Lauren McChesney</h2>
            <p className="mt-4 text-brand-text leading-relaxed text-lg">
              Lauren has a background in medical social work and healthcare marketing. She met Matt in 2018 as a customer at his first drive-in. In 2022, Lauren switched careers and joined The Moving Picture Cinema full-time. Lauren & Matt purchased Shankweiler's later that year. At Shankweiler's, Lauren draws on her social work experience to engage with the community and build strong partnerships. She is committed to amplifying the missions of local nonprofits and small businesses through unique collaborations.
            </p>
          </div>
          <div className="md:col-span-1 md:order-2">
            <div className="duotone-wrapper blue">
              <img src="https://images.squarespace-cdn.com/content/v1/6313ece0bd58de6ba038e135/60cded48-2e68-402c-8885-3f250cc09090/moi.jpg" alt="Lauren" className="w-full h-auto object-cover"/>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-20 text-center border-4 border-brand-text p-8">
        <h3 className="text-4xl font-display text-brand-text">Our Affiliations</h3>
        <div className="mt-8 flex flex-wrap justify-center items-center gap-8 opacity-75 grayscale hover:grayscale-0 transition-all duration-500">
          <img src="https://images.squarespace-cdn.com/content/v1/6313ece0bd58de6ba038e135/b526995d-6543-4674-bdd5-bf52bd5da4f0/ICA.png" alt="ICA Logo" className="h-16" />
          <img src="https://images.squarespace-cdn.com/content/v1/6313ece0bd58de6ba038e135/d4a50719-4bb1-4c79-b764-bd3d28776ee9/Proud+Member+Logo+0309-3.jpg" alt="Proud Member Logo" className="h-20" />
          <img src="https://images.squarespace-cdn.com/content/v1/6313ece0bd58de6ba038e135/2ee817cf-59e1-40f2-840d-d05c70790bb1/Untitled+design+%289%29.png" alt="Discover Lehigh Valley" className="h-16" />
          <img src="https://images.squarespace-cdn.com/content/v1/6313ece0bd58de6ba038e135/15f76aa3-e5a4-45c2-9167-f62825c05177/CinemaUnitedLogo.png" alt="Cinema United Logo" className="h-16" />
        </div>
      </div>
    </PageContainer>
  );
};

export default AboutPage;