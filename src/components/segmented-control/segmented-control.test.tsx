import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { SegmentedControl } from './index';

const ITEMS = ['Day', 'Week', 'Month'] as const;

type Item = (typeof ITEMS)[number];

interface ControlledProps {
  initial?: Item;
  onChange?: (key: Item) => void;
}

const Controlled = ({ initial = 'Week', onChange }: ControlledProps) => {
  const [activeKey, setActiveKey] = useState<Item>(initial);

  const handleChange = (key: Item) => {
    setActiveKey(key);
    onChange?.(key);
  };

  return (
    <SegmentedControl
      items={ITEMS}
      activeKey={activeKey}
      onChange={handleChange}
      aria-label="Period"
    />
  );
};

describe('SegmentedControl', () => {
  it('renders an accessible tablist with the selected tab', () => {
    render(<Controlled />);

    expect(screen.getByRole('tablist', { name: 'Period' })).toBeInTheDocument();
    expect(screen.getAllByRole('tab')).toHaveLength(ITEMS.length);
    expect(screen.getByRole('tab', { name: 'Week' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Day' })).toHaveAttribute('aria-selected', 'false');
  });

  it('keeps only the selected tab in the tab order', () => {
    render(<Controlled />);

    expect(screen.getByRole('tab', { name: 'Week' })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('tab', { name: 'Day' })).toHaveAttribute('tabindex', '-1');
    expect(screen.getByRole('tab', { name: 'Month' })).toHaveAttribute('tabindex', '-1');
  });

  it('selects a tab on click', async () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);

    await userEvent.click(screen.getByRole('tab', { name: 'Month' }));

    expect(onChange).toHaveBeenCalledWith('Month');
    expect(screen.getByRole('tab', { name: 'Month' })).toHaveAttribute('aria-selected', 'true');
  });

  it('does not fire onChange when the selected tab is clicked again', async () => {
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);

    await userEvent.click(screen.getByRole('tab', { name: 'Week' }));

    expect(onChange).not.toHaveBeenCalled();
  });

  it('moves selection and focus with arrow keys and wraps around', async () => {
    render(<Controlled initial="Month" />);
    screen.getByRole('tab', { name: 'Month' }).focus();

    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Day' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Day' })).toHaveFocus();

    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByRole('tab', { name: 'Month' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Month' })).toHaveFocus();
  });

  it('renders custom labels', () => {
    render(
      <SegmentedControl
        items={ITEMS}
        activeKey="Day"
        onChange={() => {}}
        renderLabel={(item) => item.toUpperCase()}
      />
    );

    expect(screen.getByRole('tab', { name: 'DAY' })).toBeInTheDocument();
  });

  it('shows the thumb after the first measurement', () => {
    const { container } = render(<Controlled />);

    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });
});
