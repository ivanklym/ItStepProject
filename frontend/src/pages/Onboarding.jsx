import React, { useState } from 'react';
import styles from './Onboarding.module.css';
import OnboardingSidebar from '../components/Onboarding/OnboardingSidebar/OnboardingSidebar';
import AcademicForm, { DEFAULT_VALUES } from '../components/Onboarding/AcademicForm/AcademicForm';
import ActivitiesForm, { DEFAULT_ACTIVITIES } from '../components/Onboarding/ActivitiesForm/ActivitiesForm';
import PreferencesForm, { DEFAULT_PREFERENCES } from '../components/Onboarding/PreferencesForm/PreferencesForm';

export const STEP_LABELS = ['Академічна база', 'Activities', 'Побажання'];

/**
 * Onboarding flow — Academic Base, Activities, Preferences.
 *
 * @param {Object}   props
 * @param {Function} [props.onComplete]  Called when "Далі" is pressed on the last step.
 */
const Onboarding = ({ onComplete }) => {
  const [step, setStep] = useState(0); // zero-based index into STEP_LABELS
  const [fields, setFields] = useState(DEFAULT_VALUES);
  const [activities, setActivities] = useState(DEFAULT_ACTIVITIES);
  const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES);

  const handleFieldChange = (name, value) => {
    setFields((prev) => ({ ...prev, [name]: value }));
  };

  const handleActivitiesChange = (name, value) => {
    setActivities((prev) => ({ ...prev, [name]: value }));
  };

  const goBack = () => setStep((current) => Math.max(0, current - 1));
  const goNext = () => {
    if (step >= STEP_LABELS.length - 1) {
      onComplete?.({ academic: fields, activities, preferences });
      return;
    }
    setStep((current) => current + 1);
  };

  return (
    <div className={styles.layout}>
      <OnboardingSidebar labels={STEP_LABELS} current={step} />

      <main className={styles.main}>
        {step === 0 && (
          <AcademicForm
            values={fields}
            onChange={handleFieldChange}
            onBack={goBack}
            onNext={goNext}
          />
        )}

        {step === 1 && (
          <ActivitiesForm
            values={activities}
            onChange={handleActivitiesChange}
            onBack={goBack}
            onNext={goNext}
          />
        )}

        {step === 2 && (
          <PreferencesForm
            values={preferences}
            onChange={(name, value) => setPreferences((previous) => ({ ...previous, [name]: value }))}
            onBack={goBack}
            onNext={goNext}
          />
        )}
      </main>
    </div>
  );
};

export default Onboarding;
