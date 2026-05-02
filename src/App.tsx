import './App.css';
import { carsList } from './cars.const';
import { CarList } from './shared/CarList';

function App() {
  console.log(carsList);
  return (
    <div>
      <CarList />
    </div>
  );
}

export default App;
