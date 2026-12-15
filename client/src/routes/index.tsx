import { Number, Select } from "@grui/core";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import styles from "./index.module.css";

export const Route = createFileRoute("/")({
  component: Home,
});

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
];

function Home() {
  const [count, setCount] = useState<number | null>(1);
  const [fruit, setFruit] = useState("apple");

  return (
    <main className={styles.main}>
      <h1>grUI</h1>
      <Number value={count} onValueChange={setCount} min={0} max={10} />
      <Select options={fruits} value={fruit} onValueChange={setFruit} />
    </main>
  );
}
