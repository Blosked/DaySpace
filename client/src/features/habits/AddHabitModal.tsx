
import { useEffect } from 'react';
import { Form, Input, Modal } from 'antd';

import { useAppStore } from '../../store/useAppStore';

interface AddHabitModalProps {
  open: boolean;
  onClose: () => void;
}

interface HabitFormValues {
  title: string;
}

export function AddHabitModal({
  open,
  onClose,
}: AddHabitModalProps) {
  const [form] = Form.useForm<HabitFormValues>();

  const habits = useAppStore(
    (state) => state.habits
  );

  const addHabit = useAppStore(
    (state) => state.addHabit
  );

  useEffect(() => {
    if (open) {
      form.resetFields();
    }
  }, [open, form]);

  const handleSubmit = (
    values: HabitFormValues
  ) => {
    addHabit(values.title);
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title="Новая привычка"
      open={open}
      onCancel={onClose}
      onOk={() => form.submit()}
      okText="Добавить"
      cancelText="Отмена"
      centered
      width={420}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
      >
        <Form.Item
          name="title"
          label="Название привычки"
          rules={[
            {
              required: true,
              whitespace: true,
              message: 'Введите название привычки',
            },
            {
              max: 80,
              message: 'Максимум 80 символов',
            },
            {
              validator: (_, value) => {
                const title =
                  typeof value === 'string'
                    ? value.trim().toLowerCase()
                    : '';

                const duplicate = habits.some(
                  (habit) =>
                    !habit.archivedAt &&
                    habit.title.toLowerCase() === title
                );

                return duplicate
                  ? Promise.reject(
                      new Error(
                        'Такая привычка уже существует'
                      )
                    )
                  : Promise.resolve();
              },
            },
          ]}
        >
          <Input
            placeholder="Например, читать 10 страниц"
            maxLength={80}
            showCount
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}
