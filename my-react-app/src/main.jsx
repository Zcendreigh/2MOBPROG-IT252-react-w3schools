import { createRoot } from 'react-dom/client'
 
function Car() {

  return (
<h2>My favorite Bike Ninja!</h2>
  );

}
function Garage() {
  return (
<>
<h1>Who lives in my Garage?</h1>
<Car />
<Car />
</>
  );
}

createRoot(document.getElementById('root')).render(
<Garage />

);
 