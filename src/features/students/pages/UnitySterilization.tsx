import { useState, type FormEvent } from "react";
import { Pencil, Plus, QrCode, Trash2 } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import {
  Badge,
  Button,
  Card,
  Drawer,
  Modal,
  Select,
} from "../../../core/components/ui";
import {
  NewUnityForm,
  type SterilizationUnitType,
} from "../consts";

type UnitStatus = "Pendente" | "Finalizado" | "Cancelado";

type SterilizationUnit = {
  id: string;
  code: string;
  type: SterilizationUnitType;
  status: UnitStatus;
  qrValue: string;
  units: string[];
};

const sampleUnits = ["Unidade 1", "Unidade 2", "Unidade 3"];

const initialUnits: SterilizationUnit[] = [
  {
    id: "seed-EST-0012",
    code: "EST-0012",
    type: "Pacote",
    status: "Pendente",
    qrValue: "bigdente:sterilization-unit:seed-EST-0012",
    units: [...sampleUnits],
  },
  {
    id: "seed-MAR-0024",
    code: "MAR-0024",
    type: "Marmita",
    status: "Pendente",
    qrValue: "bigdente:sterilization-unit:seed-MAR-0024",
    units: [...sampleUnits],
  },
  {
    id: "seed-EST-0036",
    code: "EST-0036",
    type: "Pacote",
    status: "Pendente",
    qrValue: "bigdente:sterilization-unit:seed-EST-0036",
    units: [...sampleUnits],
  },
];

const statusClass: Record<UnitStatus, string> = {
  Pendente: "bg-warning/10 text-warning",
  Finalizado: "bg-success-soft text-success-soft-foreground",
  Cancelado: "bg-destructive/10 text-destructive",
};
export const UnitySterilization = () => {
  const [units, setUnits] = useState(initialUnits);
  const [isRegistering, setIsRegistering] = useState(false);
  const [registerFocusRequest, setRegisterFocusRequest] = useState(0);
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);
  const [isQrVisible, setIsQrVisible] = useState(false);
  const [unitToUpdate, setUnitToUpdate] = useState<SterilizationUnit | null>(
    null,
  );
  const [selectedStatus, setSelectedStatus] =
    useState<UnitStatus>("Pendente");
  const selectedUnit =
    units.find((unit) => unit.id === selectedUnitId) ?? null;

  const openCreateForm = () => {
    setIsRegistering(true);
    setRegisterFocusRequest((request) => request + 1);
  };

  const closeForm = () => setIsRegistering(false);

  const createUnit = (type: SterilizationUnitType) => {
    const id = crypto.randomUUID();
    const prefix = type === "Pacote" ? "EST" : "MAR";
    const unit: SterilizationUnit = {
      id,
      code: `${prefix}-${id.slice(0, 8).toUpperCase()}`,
      type,
      status: "Pendente",
      qrValue: `bigdente:sterilization-unit:${id}`,
      units: [...sampleUnits],
    };

    setUnits((currentUnits) => [unit, ...currentUnits]);
    setIsRegistering(false);
  };

  const updateStatus = (unitId: string, status: UnitStatus) => {
    setUnits((currentUnits) =>
      currentUnits.map((unit) =>
        unit.id === unitId ? { ...unit, status } : unit,
      ),
    );
  };

  const openStatusForm = (unit: SterilizationUnit) => {
    setUnitToUpdate(unit);
    setSelectedStatus(unit.status);
  };

  const saveStatus = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!unitToUpdate) return;

    updateStatus(unitToUpdate.id, selectedStatus);
    setUnitToUpdate(null);
  };

  const deleteUnit = (unitId: string) => {
    setUnits((currentUnits) =>
      currentUnits.filter((unit) => unit.id !== unitId),
    );
    if (selectedUnitId === unitId) {
      setSelectedUnitId(null);
      setIsQrVisible(false);
    }
  };

  const openUnitDetails = (unit: SterilizationUnit) => {
    setSelectedUnitId(unit.id);
    setIsQrVisible(false);
  };

  const closeUnitDetails = () => {
    setSelectedUnitId(null);
    setIsQrVisible(false);
  };

  return (
    <main className="bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8">
      <div className="space-y-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <header>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Suas unidades de esterilização
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Gerencie marmitas e pacotes e acompanhe o status de cada unidade.
            </p>
          </header>
          <Button
            type="button"
            leftIcon={<Plus size={18} aria-hidden="true" />}
            className="w-full shrink-0 sm:w-auto"
            onClick={openCreateForm}
          >
            Criar Unidade
          </Button>
        </div>

        {units.length > 0 ? (
          <ul className="space-y-5" aria-label="Unidades de esterilização">
            {units.map((unit) => (
              <li key={unit.id}>
                <Card
                  as="article"
                  variant="outlined"
                  className="flex min-h-24 flex-col justify-between gap-4 rounded-2xl border-border px-5 py-4 text-foreground sm:flex-row sm:items-center sm:px-8"
                >
                  <button
                    type="button"
                    className="flex min-w-0 flex-1 flex-col items-start gap-2 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    onClick={() => openUnitDetails(unit)}
                    aria-label={`Ver detalhes de ${unit.type} ${unit.code}`}
                  >
                    <h2 className="font-medium">
                      {unit.type} {unit.code}
                    </h2>
                    <Badge className={statusClass[unit.status]}>
                      {unit.status}
                    </Badge>
                  </button>

                  <div className="flex flex-wrap gap-2 sm:justify-end">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      leftIcon={<Pencil size={15} aria-hidden="true" />}
                      className="border-warning text-warning hover:bg-warning/10"
                      onClick={() => openStatusForm(unit)}
                      aria-label={`Atualizar status de ${unit.type} ${unit.code}`}
                    >
                      Atualizar
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      leftIcon={<Trash2 size={15} aria-hidden="true" />}
                      className="border-destructive text-destructive hover:bg-destructive/10"
                      onClick={() => deleteUnit(unit.id)}
                      aria-label={`Deletar ${unit.type} ${unit.code}`}
                    >
                      Deletar
                    </Button>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        ) : (
          <Card
            variant="outlined"
            className="rounded-2xl p-8 text-center text-sm text-muted-foreground"
          >
            Nenhuma unidade cadastrada. Crie uma unidade para começar.
          </Card>
        )}
      </div>

      <Modal
        open={isRegistering}
        onClose={closeForm}
        title="Criar Unidade"
        description="Selecione o tipo de material para gerar um QR Code único."
        size="md"
      >
        <NewUnityForm
          key={registerFocusRequest}
          focusRequest={registerFocusRequest}
          onSubmit={createUnit}
        />
      </Modal>

      <Modal
        open={unitToUpdate !== null}
        onClose={() => setUnitToUpdate(null)}
        title={
          unitToUpdate
            ? `Atualizar ${unitToUpdate.type} ${unitToUpdate.code}`
            : "Atualizar unidade"
        }
        description="Selecione o novo status da marmita ou pacote."
        size="md"
      >
        <form className="space-y-5" onSubmit={saveStatus}>
          <label
            className="block space-y-3 text-sm font-medium"
            htmlFor="sterilization-unit-status"
          >
            Status
            <Select
              id="sterilization-unit-status"
              value={selectedStatus}
              onChange={(event) => {
                if (
                  event.target.value === "Pendente" ||
                  event.target.value === "Finalizado" ||
                  event.target.value === "Cancelado"
                ) {
                  setSelectedStatus(event.target.value);
                }
              }}
            >
              <option value="Pendente">Pendente</option>
              <option value="Finalizado">Finalizado</option>
              <option value="Cancelado">Cancelado</option>
            </Select>
          </label>
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setUnitToUpdate(null)}
            >
              Voltar
            </Button>
            <Button type="submit">Atualizar</Button>
          </div>
        </form>
      </Modal>

      <Drawer
        open={selectedUnit !== null}
        onClose={closeUnitDetails}
        anchor="right"
        size="md"
        title="Detalhes da unidade"
        description="Informações da marmita ou pacote selecionado."
      >
        {selectedUnit && (
          <div className="space-y-6">
            <dl className="space-y-5">
              <div>
                <dt className="text-sm text-muted-foreground">Código</dt>
                <dd className="mt-1 font-medium">{selectedUnit.code}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Tipo</dt>
                <dd className="mt-1 font-medium">{selectedUnit.type}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Status</dt>
                <dd className="mt-2">
                  <Badge className={statusClass[selectedUnit.status]}>
                    {selectedUnit.status}
                  </Badge>
                </dd>
              </div>
            </dl>

            <section aria-label={`Unidades de ${selectedUnit.type}`}>
              <h3 className="text-sm font-semibold">Unidades</h3>
              <ul className="mt-3 space-y-3">
                {selectedUnit.units.map((unitName) => (
                  <li
                    key={`${selectedUnit.id}-${unitName}`}
                    className="rounded-xl border border-border px-4 py-3 text-sm"
                  >
                    {unitName}
                  </li>
                ))}
              </ul>
            </section>

            <Button
              type="button"
              variant="outline"
              fullWidth
              leftIcon={<QrCode size={16} aria-hidden="true" />}
              onClick={() => setIsQrVisible((visible) => !visible)}
              aria-expanded={isQrVisible}
            >
              {isQrVisible ? "Ocultar QR Code" : "Abrir QR Code"}
            </Button>

            {isQrVisible && (
              <div className="flex flex-col items-center gap-4 rounded-xl border border-border p-5 text-center">
                <QRCodeSVG
                  value={selectedUnit.qrValue}
                  size={220}
                  level="H"
                  includeMargin
                  title={`QR Code de ${selectedUnit.type} ${selectedUnit.code}`}
                />
                <p className="break-all text-xs text-muted-foreground">
                  {selectedUnit.qrValue}
                </p>
              </div>
            )}
          </div>
        )}
      </Drawer>
    </main>
  );
};
