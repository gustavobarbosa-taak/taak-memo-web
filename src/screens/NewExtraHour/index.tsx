"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@components/DesignSystem/ds-Button";
import { Card } from "@components/DesignSystem/ds-Card";
import { Field } from "@components/DesignSystem/ds-Field";
import { Icon } from "@components/DesignSystem/ds-Icon";
import { Modal } from "@components/DesignSystem/ds-Modal";
import { useToast } from "@components/DesignSystem/ds-Toast/useToast";

import ActionBar from "@/components/ActionBar";
import PageHeader from "@/components/PageHeader";
import { formatHours, projects } from "@/mocks";
import * as S from "./styles";

type Entry = { id: number; start: string; end: string; description: string };

function minutesOf(entry: Entry) {
  const [startHour, startMinute] = entry.start.split(":").map(Number);
  const [endHour, endMinute] = entry.end.split(":").map(Number);
  return Math.max(0, endHour * 60 + endMinute - (startHour * 60 + startMinute));
}

export default function NewExtraHour() {
  const router = useRouter();
  const { toast } = useToast();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [entries, setEntries] = useState<Entry[]>([{ id: 0, start: "19:00", end: "22:30", description: "Deploy fora do horário" }]);

  const total = formatHours(entries.reduce((sum, entry) => sum + minutesOf(entry), 0));

  const update = (id: number, patch: Partial<Entry>) =>
    setEntries((current) => current.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry)));

  const addEntry = () =>
    setEntries((current) => [...current, { id: current.length, start: "18:00", end: "20:00", description: "" }]);

  const removeEntry = (id: number) => setEntries((current) => current.filter((entry) => entry.id !== id));

  const finish = (message: string) => {
    setConfirmOpen(false);
    toast({ color: "success", title: message });
    router.push("/solicitacoes");
  };

  return (
    <>
      <PageHeader title="Hora extra" description="Registre os períodos trabalhados fora da jornada." />

      <S.Form>
        <Card title="Projeto">
          <Field
            input="select"
            label="Projeto"
            options={projects.map((project) => ({ value: project.id, label: project.name }))}
            defaultValue={[projects[0].id]}
          />
        </Card>

        <Card
          title="Horas extras"
          actions={
            <Button size="small" variant="outline" prefix={<Icon name="plus" />} onClick={addEntry}>
              Adicionar hora extra
            </Button>
          }
        >
          <S.Entries>
            {entries.map((entry) => (
              <S.Entry key={entry.id}>
                <Field input="date" label="Data" defaultValue={new Date(2026, 11, 17)} />
                <Field input="time" label="Início" value={entry.start} onValueChange={(start) => update(entry.id, { start })} />
                <Field input="time" label="Fim" value={entry.end} onValueChange={(end) => update(entry.id, { end })} />
                <Field
                  input="text"
                  label="Descrição"
                  value={entry.description}
                  onValueChange={(description) => update(entry.id, { description })}
                />
                <Button
                  variant="ghost"
                  iconOnly
                  aria-label="Excluir período"
                  disabled={entries.length === 1}
                  onClick={() => removeEntry(entry.id)}
                >
                  <Icon name="trash" />
                </Button>
              </S.Entry>
            ))}
          </S.Entries>
        </Card>

        <Card title="Resumo">
          <S.Total>Total {total}</S.Total>
        </Card>

        <ActionBar>
          <Button variant="secondary" onClick={() => finish("Rascunho salvo")}>
            Salvar rascunho
          </Button>
          <Button variant="accent" onClick={() => setConfirmOpen(true)}>
            Enviar para aprovação
          </Button>
        </ActionBar>
      </S.Form>

      <Modal
        size="small"
        title="Enviar hora extra?"
        description={`${entries.length} período(s), total de ${total}. Depois de enviada, segue para aprovação.`}
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        actions={
          <>
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
              Cancelar
            </Button>
            <Button variant="accent" onClick={() => finish("Hora extra enviada para aprovação")}>
              Enviar
            </Button>
          </>
        }
      />
    </>
  );
}
