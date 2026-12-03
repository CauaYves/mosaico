"use client";

import { DateField } from "@multiclubes/ui/components/date-field";
import { Field, FieldLabel } from "@multiclubes/ui/components/field";
import * as React from "react";

// Quem responde é um adulto: a roda abre 35 anos atrás, perto da maioria das respostas.
const likelyBirthDate = `${new Date().getFullYear() - 35}-01-01`;

export default function DateFieldDefaultDate() {
  const [birthDate, setBirthDate] = React.useState("");

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor="birth-date-default">Data de nascimento</FieldLabel>
      <DateField
        id="birth-date-default"
        mode="drawer"
        label="Data de nascimento"
        defaultDate={likelyBirthDate}
        value={birthDate}
        onChange={setBirthDate}
      />
    </Field>
  );
}
