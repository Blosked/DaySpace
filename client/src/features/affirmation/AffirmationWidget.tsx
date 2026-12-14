
import { Sparkles } from 'lucide-react';
import dayjs from 'dayjs';

import { Widget } from '../../components/Widget/Widget';
import { useAppStore } from '../../store/useAppStore';
import { AFFIRMATIONS } from '../../data/affirmations';
import { getDailyItem } from '../../utils/daily';

import './AffirmationWidget.scss';

export function AffirmationWidget() {
  const selectedDate = useAppStore(
    (state) => state.selectedDate
  );

  const affirmation = getDailyItem(
    AFFIRMATIONS,
    `affirmation:${selectedDate}`
  );

  return (
    <Widget
      title="Аффирмация дня"
      icon={<Sparkles />}
      className="dashboard__affirmation"
      action={
        <span className="affirmation-widget__date">
          {dayjs(selectedDate).format('D MMMM')}
        </span>
      }
    >
      <div className="affirmation-widget">
        <blockquote className="affirmation-widget__quote">
          «{affirmation}»
        </blockquote>

        <p className="affirmation-widget__caption">
          Небольшое напоминание для вдохновения.
          Развлекательный контент.
        </p>

        <Sparkles
          className="affirmation-widget__decoration"
          size={110}
          aria-hidden="true"
        />
      </div>
    </Widget>
  );
}
