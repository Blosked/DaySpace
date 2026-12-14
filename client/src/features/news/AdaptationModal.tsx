
import {
  Button,
  Modal,
  Popconfirm,
  Statistic,
} from 'antd';

import { RotateCcw } from 'lucide-react';

import {
  useAppStore,
} from '../../store/useAppStore';

import {
  NEWS_CATEGORIES,
} from '../../data/categories';

import {
  getCategoryWeights,
} from '../../utils/recommendations';

import {
  RECOMMENDATION_CONFIG as CONFIG,
} from '../../data/recommendationConfig';

interface AdaptationModalProps {
  open: boolean;
  onClose: () => void;
}

export function AdaptationModal({
  open,
  onClose,
}: AdaptationModalProps) {
  const feedback = useAppStore(
    (state) => state.newsFeedback
  );

  const resetAdaptation = useAppStore(
    (state) => state.resetAdaptation
  );

  const weights = getCategoryWeights(feedback);

  const feedbackList = Object.values(feedback);

  const positiveCount = feedbackList.filter(
    (item) => item.value === 1
  ).length;

  const negativeCount = feedbackList.filter(
    (item) => item.value === -1
  ).length;

  return (
    <Modal
      open={open}
      onCancel={onClose}
      title="Настройки рекомендаций"
      footer={null}
      centered
      width={560}
    >
      <div className="adaptation-modal">
        <p className="adaptation-modal__description">
          DaySpace адаптирует новостную ленту
          на основе ваших оценок публикаций.
        </p>

        <div className="adaptation-modal__stats">
          <div className="adaptation-stat adaptation-stat--positive">
            <Statistic
              title="Положительные оценки"
              value={positiveCount}
            />
          </div>

          <div className="adaptation-stat adaptation-stat--negative">
            <Statistic
              title="Отрицательные оценки"
              value={negativeCount}
            />
          </div>
        </div>

        <h3>Веса категорий</h3>

        <div className="adaptation-modal__weights">
          {NEWS_CATEGORIES.map((category) => {
            const weight = weights[category.value];

            const percent =
              Math.abs(weight) /
              CONFIG.maxAdaptationWeight * 50;

            return (
              <div
                key={category.value}
                className="adaptation-weight"
              >
                <span className="adaptation-weight__label">
                  {category.emoji} {category.label}
                </span>

                <div
                  className="adaptation-weight__track"
                  aria-hidden="true"
                >
                  <div
                    className={[
                      'adaptation-weight__fill',
                      weight < 0
                        ? 'adaptation-weight__fill--negative'
                        : 'adaptation-weight__fill--positive',
                    ].join(' ')}
                    style={{
                      width: `${percent}%`,
                    }}
                  />
                </div>

                <strong
                  className={[
                    'adaptation-weight__value',
                    weight > 0
                      ? 'score-positive'
                      : weight < 0
                        ? 'score-negative'
                        : 'score-neutral',
                  ].join(' ')}
                >
                  {weight > 0 ? '+' : ''}
                  {weight}
                </strong>
              </div>
            );
          })}
        </div>

        <div className="adaptation-modal__rules">
          <h3>Как это работает?</h3>

          <p>
            Интересы из профиля добавляют
            {' '}{CONFIG.interestBonus} баллов.
            Положительная оценка увеличивает вес
            категории на
            {' '}{CONFIG.positiveFeedbackWeight},
            отрицательная уменьшает на
            {' '}{Math.abs(CONFIG.negativeFeedbackWeight)}.
          </p>

          <p>
            Вес каждой категории ограничен
            диапазоном от
            {' '}{CONFIG.minAdaptationWeight}
            {' '}до {CONFIG.maxAdaptationWeight}.
            Свежие публикации получают
            дополнительный бонус.
          </p>
        </div>

        <p className="adaptation-modal__caption">
          Сброс удаляет только историю оценок.
          Профиль, интересы и привычки сохраняются.
        </p>

        <Popconfirm
          title="Сбросить адаптацию?"
          description="Все оценки новостей будут удалены."
          okText="Сбросить"
          cancelText="Отмена"
          onConfirm={resetAdaptation}
          disabled={feedbackList.length === 0}
        >
          <Button
            danger
            block
            disabled={feedbackList.length === 0}
            icon={<RotateCcw size={16} />}
          >
            Сбросить адаптацию
          </Button>
        </Popconfirm>
      </div>
    </Modal>
  );
}
