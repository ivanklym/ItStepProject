import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Onboarding from '../pages/Onboarding';

describe('Preferences flow', () => {
  it('retains preferences when going back and passes all three steps on completion', () => {
    const onComplete = vi.fn();
    render(<Onboarding onComplete={onComplete} />);
    const next = () => fireEvent.click(screen.getByRole('button', { name: /Далі/ }));
    next();
    next();
    fireEvent.change(screen.getByLabelText('Бюджет на рік'), { target: { value: '50000' } });
    fireEvent.change(screen.getByLabelText('Штат або місто'), { target: { value: 'Boston' } });
    fireEvent.click(screen.getByRole('button', { name: 'Назад' }));
    next();
    expect(screen.getByLabelText('Бюджет на рік')).toHaveValue('50000');
    expect(screen.getByLabelText('Штат або місто')).toHaveValue('Boston');
    next();
    expect(onComplete).toHaveBeenCalledOnce();
    expect(onComplete).toHaveBeenCalledWith(expect.objectContaining({
      academic: expect.objectContaining({ gpa: '3.8' }),
      activities: expect.objectContaining({ tags: expect.any(Array) }),
      preferences: { budget: '50000', financialAid: 'yes', location: 'Boston', size: 'medium' },
    }));
  });
});
