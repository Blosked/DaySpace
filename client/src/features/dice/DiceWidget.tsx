
import { Button } from 'antd';
import { Dices } from 'lucide-react';

import { Widget } from '../../components/Widget/Widget';
import { useAppStore } from '../../store/useAppStore';
import { rollDice } from '../../utils/daily';
import { isFutureDate } from '../../utils/habits';

import './DiceWidget.scss';

const DICE_FACES: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

export function DiceWidget() {
  const selectedDate = useAppStore(
    (state) => state.selectedDate
  );

  const value = useAppStore(
    (state) =>
      state.dailyActivities[selectedDate]?.diceRoll
  );

  const setDiceRoll = useAppStore(
    (state) => state.setDiceRoll
  );

  const future = isFutureDate(selectedDate);

  const handleRoll = () => {
    if (value !== undefined || future) {
      return;
    }

    setDiceRoll(selectedDate, rollDice());
  };

  return (
    <Widget
      title="Кубик удачи"
      icon={<Dices />}
      className="dashboard__dice"
    >
      <div className="dice-widget">
        <div className="dice-widget__stage">
          <div
            key={`${selectedDate}:${value ?? 'empty'}`}
            className={[
              'dice',
              value !== undefined ? 'dice--rolled' : '',
            ].join(' ')}
            role="img"
            aria-label={
              value !== undefined
                ? `Выпало число ${value}`
                : 'Кубик ещё не брошен'
            }
          >
            {value !== undefined ? (
              Array.from({ length: 9 }, (_, index) => (
                <span
                  key={index}
                  className={[
                    'dice__dot',
                    DICE_FACES[value]?.includes(index)
                      ? 'dice__dot--visible'
                      : '',
                  ].join(' ')}
                />
              ))
            ) : (
              <span className="dice__placeholder">
                ?
              </span>
            )}
          </div>
        </div>

        <h3
          className="dice-widget__result"
          aria-live="polite"
        >
          {value !== undefined
            ? `Выпало число ${value}`
            : 'Испытайте удачу'}
        </h3>

        <Button
          type="primary"
          block
          icon={<Dices size={16} />}
          disabled={value !== undefined || future}
          onClick={handleRoll}
        >
          {value !== undefined
            ? 'Кубик уже брошен'
            : future
              ? 'Дата ещё не наступила'
              : 'Бросить кубик'}
        </Button>

        <p className="dice-widget__caption">
          Один бросок на выбранную дату.
          Развлекательный контент.
        </p>
      </div>
    </Widget>
  );
}
