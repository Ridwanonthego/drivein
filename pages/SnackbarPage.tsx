import React from 'react';
import PageContainer from '../components/PageContainer';

interface MenuItemProps {
  name: string;
  price: string;
  description?: string;
}

const menuCategories = [
  {
    name: "From the Popper",
    color: "text-brand-red",
    items: [
      { name: "Classic Popcorn", price: "$6 / $8 / $10", description: "Freshly popped with real butter." },
      { name: "Caramel Corn", price: "$7", description: "Sweet, crunchy, and irresistible." },
      { name: "Assorted Candy", price: "$4", description: "From chocolate bars to gummy treats." },
    ],
  },
  {
    name: "Hot Eats",
    color: "text-brand-blue",
    items: [
      { name: "All-Beef Hot Dog", price: "$5", description: "Served on a warm bun. Add chili-cheese for $2." },
      { name: "Cheeseburger", price: "$8", description: "1/4 lb patty with American cheese, lettuce, and tomato." },
      { name: "Chicken Tenders", price: "$9", description: "Crispy tenders with your choice of dipping sauce." },
      { name: "French Fries", price: "$4 / $6", description: "Golden and crispy. Add cheese for $1." },
      { name: "Nachos with Cheese", price: "$6", description: "Add jalapeños for an extra kick." },
      { name: "Soft Pretzel", price: "$4", description: "Served warm with mustard or cheese sauce." },
    ],
  },
  {
    name: "Cool Sips",
    color: "text-brand-text",
    items: [
      { name: "Fountain Soda", price: "$4 / $5", description: "Coke, Diet Coke, Sprite, Root Beer, Lemonade." },
      { name: "Bottled Water", price: "$3" },
      { name: "Hot Chocolate", price: "$4", description: "Perfect for chilly nights." },
      { name: "Coffee", price: "$3", description: "Freshly brewed." },
    ],
  },
];

const MenuItem: React.FC<MenuItemProps> = ({ name, price, description }) => (
  <div className="py-3">
    <div className="flex justify-between items-baseline">
      <h4 className="text-xl font-bold text-brand-text">{name}</h4>
      <p className="text-lg font-bold text-brand-text">{price}</p>
    </div>
    {description && <p className="text-md text-brand-text/80">{description}</p>}
  </div>
);

const MenuCategory: React.FC<{ name: string; items: MenuItemProps[], color: string }> = ({ name, items, color }) => (
  <div className="bg-brand-bg/80 p-6 border-2 border-brand-text shadow-hard">
    <h3 className={`text-5xl font-display ${color} border-b-4 border-current pb-2 mb-2`}>{name}</h3>
    <div className="divide-y-2 divide-brand-text/20 divide-dotted">
        {items.map(item => <MenuItem key={item.name} {...item} />)}
    </div>
  </div>
);

const SnackbarPage: React.FC = () => {
  return (
    <div className="halftone-dot-yellow">
        <PageContainer>
            <div className="text-center">
                <h1 className="text-6xl font-display font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
                    <span className="block text-brand-bg" style={{ WebkitTextStroke: '2px #2E2E2E', textShadow: '5px 5px 0px #D72C2C' }}>Let’s All Go to the Lobby</span>
                    <span className="block text-brand-text mt-2">To Get Ourselves A Treat</span>
                </h1>
                <p className="mt-8 max-w-lg mx-auto text-xl text-brand-text sm:max-w-3xl font-semibold bg-brand-bg/80 p-4 border-2 border-brand-text shadow-hard">
                    Support our theater by visiting the snackbar! We offer a wide variety of tasty treats ranging from simple munchies to complete meals.
                </p>
            </div>
            
            <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
                {menuCategories.map(category => (
                    <MenuCategory key={category.name} {...category} />
                ))}
            </div>

            <div className="mt-12 bg-brand-bg p-6 border-2 border-brand-text shadow-hard text-center">
                <p className="text-xl text-brand-text font-bold uppercase">
                    The snack bar opens with our gates, and remains open until the start of the second feature.
                </p>
            </div>

        </PageContainer>
    </div>
  );
};

export default SnackbarPage;