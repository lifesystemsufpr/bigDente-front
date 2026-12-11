import { useState, type FormEvent } from "react";
import { Pencil, Plus, QrCode, Trash2 } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import {
  Badge,
  Button,
  Card,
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
};

const initialUnits: SterilizationUnit[] = [
  {
    id: "seed-EST-0012",
    code: "EST-0012",
    type: "Pacote",
    status: "Pendente",
    qrValue: "bigdente:sterilization-unit:seed-EST-0012",
  },
];

const statusClass: Record<UnitStatus, string> = {
  Pendente: "bg-warning/10 text-warning",
  Finalizado: "bg-success-soft text-success-soft-foreground",
  Cancelado: "bg-destructive/10 text-destructive",
};
//O qrcode da pagina e temporario, vou mudar depois quando inserir o drawer 
export const UnitySterilization = () => {
  const [units, setUnits] = useState(initialUnits);
  const [isRegistering, setIsRegistering] = useState(false);
  const [registerFocusRequest, setRegisterFocusRequest] = useState(0);
  const [qrUnit, setQrUnit] = useState<SterilizationUnit | null>(null);
  const [unitToUpdate, setUnitToUpdate] = useState<SterilizationUnit | null>(
    null,
  );
  const [selectedStatus, setSelectedStatus] =
    useState<UnitStatus>("Pendente");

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
    };

    setUnits((currentUnits) => [unit, ...currentUnits]);
    setIsRegistering(false);
    setQrUnit(unit);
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
                  <div className="space-y-2">
                    <h2 className="font-medium">
                      {unit.type} {unit.code}
                    </h2>
                    <Badge className={statusClass[unit.status]}>
                      {unit.status}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-2 sm:justify-end">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      leftIcon={<QrCode size={15} aria-hidden="true" />}
                      onClick={() => setQrUnit(unit)}
                      aria-label={`Exibir QR Code de ${unit.type} ${unit.code}`}
                    >
                      QR Code
                    </Button>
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

      <Modal
        open={qrUnit !== null}
        onClose={() => setQrUnit(null)}
        title={qrUnit ? `QR Code · ${qrUnit.type} ${qrUnit.code}` : "QR Code"}
        description="Este código identifica exclusivamente esta unidade."
        size="md"
      >
        {qrUnit && (
          <div className="flex flex-col items-center gap-4 text-center">
            <QRCodeSVG
              value={qrUnit.qrValue}
              size={240}
              level="H"
              includeMargin
              title={`QR Code de ${qrUnit.type} ${qrUnit.code}`}
            />
            <p className="break-all text-xs text-muted-foreground">
              {qrUnit.qrValue}
            </p>
            <Button type="button" onClick={() => setQrUnit(null)}>
              Fechar
            </Button>
          </div>
        )}
      </Modal>
    </main>
  );
};
