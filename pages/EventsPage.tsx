import React from 'react';
import PageContainer from '../components/PageContainer';

const MovieEventCard: React.FC<{
    title: string;
    schedule: string;
    description: React.ReactNode;
    color: 'red' | 'blue' | 'yellow';
    images: { src: string; alt: string }[];
}> = ({ title, schedule, description, color, images }) => {
    const colorClasses = {
        red: 'text-brand-red',
        blue: 'text-brand-blue',
        yellow: 'text-brand-yellow',
    };
    const duotoneColorClass = color === 'blue' ? 'blue' : '';

    return (
        <div className="bg-brand-bg border-4 border-brand-text shadow-hard flex flex-col h-full transition-all duration-300 hover:shadow-hard-lg hover:-translate-y-1 overflow-hidden">
            <div className={`grid ${images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                {images.map((image, index) => (
                    <div key={index} className={`duotone-wrapper ${duotoneColorClass} w-full`}>
                         <img src={image.src} alt={image.alt} className="w-full h-80 object-cover object-top" />
                    </div>
                ))}
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <h3 className={`text-4xl font-display font-bold ${colorClasses[color]}`}>{title}</h3>
                <p className="font-semibold text-brand-text mt-1 text-lg">{schedule}</p>
                <div className="text-brand-text/90 mt-4 space-y-2 flex-grow">{description}</div>
                <a href="#!" role="button" className="mt-6 bg-brand-red text-brand-bg font-bold py-2 px-5 border-2 border-brand-text shadow-hard-sm hover:bg-brand-yellow hover:text-brand-text transition-all duration-200 uppercase w-full text-center">
                    Get Tickets Here
                </a>
            </div>
        </div>
    );
};

const SpecialEventCard: React.FC<{ title: string; date: string; description: string; image: string; }> = ({ title, date, description, image }) => (
    <div className="bg-brand-bg border-4 border-brand-text shadow-hard overflow-hidden flex flex-col transition-all duration-300 hover:shadow-hard-lg hover:-translate-y-1">
        <div className="duotone-wrapper blue w-full">
          <img src={image} alt={title} className="w-full h-48 object-cover" />
        </div>
        <div className="p-6 flex flex-col justify-between flex-grow">
            <div>
                <h3 className="text-4xl font-display font-bold text-brand-blue">{title}</h3>
                <p className="font-semibold text-brand-text mt-1 text-lg">{date}</p>
                <p className="text-brand-text/90 mt-4">{description}</p>
            </div>
            <a href="#!" role="button" className="mt-6 bg-brand-yellow text-brand-text font-bold py-2 px-5 border-2 border-brand-text shadow-hard-sm hover:bg-brand-red hover:text-brand-bg transition-opacity uppercase w-full md:w-auto self-start text-center">
                Vendor Application
            </a>
        </div>
    </div>
);

const EventsPage: React.FC = () => {
  return (
    <PageContainer>
      <div className="text-center">
        <h1 className="text-7xl font-display text-brand-red" style={{ WebkitTextStroke: '2px #2E2E2E' }}>Upcoming Events</h1>
        <p className="mt-4 text-xl text-brand-text max-w-2xl mx-auto">
            Tickets for our announced public events are now available to purchase online!
        </p>
      </div>

      <div className="mt-12">
        <h2 className="text-5xl font-display text-brand-text border-b-4 border-brand-red pb-2 mb-8">Upcoming Movie Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <MovieEventCard
                title="Freakier Friday & Superman"
                schedule="August 15-21"
                color="red"
                images={[
                    { src: 'https://www.refinery29.com/images/11926428.jpg?format=webp&width=720&height=864&quality=85', alt: 'Freakier Friday Poster' },
                    { src: 'https://upload.wikimedia.org/wikipedia/en/thumb/3/32/Superman_%282025_film%29_poster.jpg/250px-Superman_%282025_film%29_poster.jpg', alt: 'Superman 2025 Poster' }
                ]}
                description={<>
                    <p><strong>Fri, Aug 15:</strong> 8:30pm Superman, 10:20pm Freakier Friday</p>
                    <p><strong>Aug 16-21:</strong> 8:30pm Freakier Friday, 10:30pm Superman</p>
                </>}
            />
            <MovieEventCard
                title="The Naked Gun & Together"
                schedule="August 22-27"
                color="blue"
                images={[
                    { src: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRq1pSxTpatLdrtK3aPQeLpQTSIm_MIC3u63tcw8i3gWeU7Fn5soCadt8GyG9J9bZZw128J', alt: 'The Naked Gun Poster' }
                ]}
                description={<>
                    <p>Part of "Date Night @ The Drive-in"!</p>
                    <p><strong>Schedule:</strong> 6:30pm Gates, 8:30pm The Naked Gun, 10:10pm Together</p>
                </>}
            />
            <MovieEventCard
                title="JAWS - 50th Anniversary"
                schedule="August 28 – September 1"
                color="yellow"
                 images={[
                    { src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2aHWSH1tP39SULCOD0jM2C2BLimCL_WZ82A&s', alt: 'Jaws Movie Poster' }
                ]}
                description={<>
                    <p>Celebrate the classic!</p>
                    <p><strong>Schedule:</strong> 6:30pm Gates, 8:10pm JAWS, 10:30pm TBA</p>
                </>}
            />
        </div>
      </div>

      <div className="mt-20">
        <h2 className="text-5xl font-display text-brand-text border-b-4 border-brand-blue pb-2 mb-8">Special Events & Markets</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <SpecialEventCard
                title="The Farm & Food Festival"
                date="September 20, 2025 from 9AM-2PM"
                description="A daytime vendor event celebrating the diverse and delicious foods of the Lehigh Valley, presented by Crooked Row Farm. This event is free to attend!"
                image="https://images.squarespace-cdn.com/content/v1/6313ece0bd58de6ba038e135/e1ce1cfd-e208-4484-9d56-42a13db1ea72/FAFF.jpg"
            />
            <SpecialEventCard
                title="Night Market"
                date="Friday, September 12, from 7pm to midnight"
                description="Our first annual Night Market! A celebration of gothic macabre and majesty with a curious curation of spellbinding style, steampunk flair, and whimsical oddities, complete with vintage films on screen. Free to attend!"
                image="https://images.squarespace-cdn.com/content/v1/6313ece0bd58de6ba038e135/51fa1367-2e36-4f7e-ad5a-11cef73181d7/night+market+%281%29.jpg"
            />
        </div>
      </div>

    </PageContainer>
  );
};

export default EventsPage;
