import { NumberField } from "@base-ui/react/number-field";
import base from "../../base.module.css";
import styles from "./Number.module.css";

export const Number = ({
  id,
  value,
  onValueChange,
  min,
  max,
  step,
  largeStep,
  disabled,
  format,
  placeholder,
}: {
  id?: string;
  value: number | null;
  onValueChange: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  largeStep?: number;
  disabled?: boolean;
  format?: Intl.NumberFormatOptions;
  placeholder?: string;
}) => (
  <NumberField.Root
    id={id}
    value={value}
    onValueChange={onValueChange}
    min={min}
    max={max}
    step={step}
    largeStep={largeStep}
    format={format}
    allowWheelScrub={true}
    disabled={disabled}
  >
    <NumberField.Group className={`${base.input} ${styles.group}`}>
      <NumberField.Input className={styles.input} placeholder={placeholder} />
      <div className={styles.steppers}>
        <NumberField.Increment className={styles.button}>
          <PlusIcon />
        </NumberField.Increment>
        <NumberField.Decrement className={styles.button}>
          <MinusIcon />
        </NumberField.Decrement>
      </div>
    </NumberField.Group>
  </NumberField.Root>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 7 7">
    <path stroke="currentColor" strokeWidth="1" d="M3.5 0v7M0 3.5h7" />
  </svg>
);

const MinusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 7 7">
    <path stroke="currentColor" strokeWidth="1" d="M0 3.5h7" />
  </svg>
);
