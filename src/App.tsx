import './framer/styles.css'

import SubscriptionsFramerComponent from './framer/subscriptions'

export default function App() {
  return (
    <div className='flex flex-col items-center gap-3 bg-[rgb(249,_250,_251)]'>
      <SubscriptionsFramerComponent.Responsive />
    </div>
  );
};