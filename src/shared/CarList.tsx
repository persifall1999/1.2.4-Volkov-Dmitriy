import { carsList } from '../cars.const';

export const CarList = () => {
  return (
    <>
      <div className="car-item header">
        <div className="car-col">Марка</div>
        <div className="car-col">Цена</div>
        <div className="car-col">Год</div>
        <div className="car-col">Цвет</div>
        <div className="car-col">Заказать</div>
      </div>
      {!!carsList.length &&
        carsList.map((car, index) => {
          return (
            <div className="car-item" key={index}>
              <div className="car-col">
                {car.brand} {car.model}
              </div>
              <div className="car-col">
                {car.price} {car.сurrency}
              </div>
              <div className="car-col">{car.year}</div>
              <div className="car-col">
                <select className="color-change" defaultValue="placeholder">
                  <option value="placeholder" disabled hidden>
                    Выберите цвет
                  </option>
                  {car.color.map((color, i) => {
                    return (
                      <option key={i} value={color}>
                        {color}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="car-col">
                {car.isReserved ? (
                  <p className="car-reserved">Зарезервирован</p>
                ) : (
                  <button>Забронировать</button>
                )}
              </div>
            </div>
          );
        })}
      {!carsList.length && 'Автомобили не найдены'}
    </>
  );
};
