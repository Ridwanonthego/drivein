import React from 'react';
import PageContainer from '../components/PageContainer';

const historyEvents = [
  { year: '1933', description: "Richard Hollingshead opens New Jersey's 1st Drive-in, remembered as the 1st in America, in Camden." },
  { year: '1934', description: 'Wilson Shankweiler opens Pennsylvania\'s 1st Drive-in on April 15. Originally "Shankweiler’s Park-In Theatre,” it was the 2nd Drive-in to open in America.' },
  { year: '1948', description: 'Speaker poles and Car Speakers are installed at Shankweiler\'s Drive-in.' },
  { year: '1955', description: 'Hurricane Diane levels the projection booth and screen. A new CinemaScope Screen and Snack Bar / Projection Room building is constructed.' },
  { year: '1959', description: 'Bob Malkames purchases the drive-in from Wilson Shankweiler.' },
  { year: '1982', description: 'AM radio micro-vicinity broadcasting is introduced to deliver the movies\' soundtrack.' },
  { year: '1984', description: 'Electrical contractor Paul Geissinger and his wife, Susan, purchase Shankweiler’s.' },
  { year: '1986', description: 'FM radio micro-vicinity broadcasting is introduced, becoming the 1st Drive-in to feature audio in FM broadcast Stereo.' },
  { year: '2002', description: 'The latest in cinema sound reproduction was achieved with new Red LED soundtrack readers and a more powerful FM stereo transmitter.' },
  { year: '2013', description: 'A State-of-the-Art digital Barco Alchemy Cinema projector was installed.' },
  { year: '2022', description: 'Shankweiler’s Drive-In Theatre is purchased by The Moving Picture Cinema (Matthew McClanahan and Lauren McChesney), ensuring its continuation.' },
  { year: '2022', description: 'The theater expands to year-round operation.' },
];

const HistoryPage: React.FC = () => {
  return (
    <PageContainer>
      <div className="text-center">
        <h1 className="text-7xl font-display text-brand-red" style={{ WebkitTextStroke: '2px #2E2E2E' }}>A History of Innovation</h1>
        <p className="mt-4 text-2xl font-sans font-semibold text-brand-text">An American tradition spanning nearly a century.</p>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="duotone-wrapper">
          <img src="https://images.squarespace-cdn.com/content/v1/6313ece0bd58de6ba038e135/c500a4fc-c6f2-46d4-be20-27b5aa5c69fa/Shankweilers_History_1.png" alt="Historic photo of Shankweiler's" className="rounded-none shadow-lg w-full h-full object-cover"/>
        </div>
        <div className="duotone-wrapper blue">
          <img src="https://images.squarespace-cdn.com/content/v1/6313ece0bd58de6ba038e135/dbb13108-d993-4c7e-b6f6-1d54c25a3b32/10-58-700x394.jpg" alt="Vintage cars at the drive-in" className="rounded-none shadow-lg w-full h-full object-cover"/>
        </div>
      </div>
      
      <div className="mt-16 max-w-4xl mx-auto">
        <div className="flow-root">
          <ul className="-mb-8">
            {historyEvents.map((event, eventIdx) => (
              <li key={event.year + eventIdx}>
                <div className="relative pb-8 group">
                  {eventIdx !== historyEvents.length - 1 ? (
                    <span className="absolute top-4 left-4 -ml-px h-full w-1.5 bg-brand-text/50" aria-hidden="true"></span>
                  ) : null}
                  <div className="relative flex space-x-4 items-start p-2 rounded-lg group-hover:bg-brand-yellow/20 transition-colors duration-300">
                    <div>
                      <span className="h-8 w-8 bg-brand-red flex items-center justify-center border-2 border-brand-text">
                        <span className="text-brand-bg font-bold text-xs">{event.year.slice(-2)}</span>
                      </span>
                    </div>
                    <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                      <div>
                        <p className="text-lg text-brand-text">{event.description}</p>
                      </div>
                      <div className="text-right text-lg whitespace-nowrap pl-4">
                        <time className="font-display text-3xl text-brand-red opacity-80">{event.year}</time>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PageContainer>
  );
};

export default HistoryPage;