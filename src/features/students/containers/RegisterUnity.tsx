import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button, Select } from "../../../core/components/ui";

export type SterilizationUnitType = "Pacote" | "Marmita";

interface RegisterUnityProps {
  focusRequest?: number;
  onSubmit: (type: SterilizationUnitType) => void;
}

export function RegisterUnity({
  focusRequest = 0,
  onSubmit,
}: RegisterUnityProps) {
  const [type, setType] = useState<SterilizationUnitType>("Pacote");
  const selectRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    if (focusRequest > 0) {
      selectRef.current?.focus();
    }
  }, [focusRequest]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(type);
  };

  return (
    <form
      className="flex min-h-[280px] flex-col justify-between gap-8"
      onSubmit={handleSubmit}
    >
      <label
        className="block space-y-3 text-sm font-medium"
        htmlFor="sterilization-unit-type"
      >
        Tipo
        <Select
          ref={selectRef}
          id="sterilization-unit-type"
          value={type}
          onChange={(event) => {
            if (
              event.target.value === "Pacote" ||
              event.target.value === "Marmita"
            ) {
              setType(event.target.value);
            }
          }}
        >
          <option value="Pacote">Pacote</option>
          <option value="Marmita">Marmita</option>
        </Select>
      </label>

      <Button type="submit" fullWidth>
        Criar
      </Button>
    </form>
  );
}
