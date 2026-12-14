
import { Button } from 'antd';
import { Layers, Sparkles } from 'lucide-react';

import { Widget } from '../../components/Widget/Widget';
import { useAppStore } from '../../store/useAppStore';
import { TAROT_CARDS } from '../../data/tarot';
import { getRandomItem } from '../../utils/daily';
import { isFutureDate } from '../../utils/habits';

import './TarotWidget.scss';

export function TarotWidget() {
  const selectedDate = useAppStore(
    (state) => state.selectedDate
  );

  const cardId = useAppStore(
    (state) =>
      state.dailyActivities[selectedDate]?.tarotCardId
  );

  const setTarotCard = useAppStore(
    (state) => state.setTarotCard
  );

  const card = TAROT_CARDS.find(
    (item) => item.id === cardId
  );

  const future = isFutureDate(selectedDate);

  const handleDraw = () => {
    if (cardId || future) {
      return;
    }

    const randomCard = getRandomItem(TAROT_CARDS);

    setTarotCard(selectedDate, randomCard.id);
  };

  return (
    <Widget
      title="Карта Таро"
      icon={<Layers />}
      className="dashboard__tarot"
    >
      <div className="tarot-widget">
        <div
          key={`${selectedDate}:${cardId ?? 'back'}`}
          className={[
            'tarot-card',
            card ? 'tarot-card--revealed' : '',
          ].join(' ')}
        >
          <div className="tarot-card__frame">
            <span className="tarot-card__number">
              {card?.number ?? '✦'}
            </span>

            <div className="tarot-card__symbol">
              {card?.symbol ?? '✧'}
            </div>

            <span className="tarot-card__name">
              {card?.name ?? 'DAYSPACE'}
            </span>
          </div>
        </div>

        {card ? (
          <div className="tarot-widget__result">
            <h3>{card.name}</h3>
            <p>{card.meaning}</p>
          </div>
        ) : (
          <p className="tarot-widget__description">
            Вытяните символическую карту выбранного дня.
          </p>
        )}

        <Button
          type="primary"
          block
          icon={<Sparkles size={16} />}
          disabled={Boolean(cardId) || future}
          onClick={handleDraw}
        >
          {cardId
            ? 'Карта уже получена'
            : future
              ? 'Дата ещё не наступила'
              : 'Вытянуть карту'}
        </Button>

        <p className="tarot-widget__caption">
          Одна карта на выбранную дату.
          Развлекательный контент.
        </p>
      </div>
    </Widget>
  );
}
