"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@components/DesignSystem/ds-Button";
import { Card } from "@components/DesignSystem/ds-Card";
import { Field } from "@components/DesignSystem/ds-Field";
import { Modal } from "@components/DesignSystem/ds-Modal";
import { useToast } from "@components/DesignSystem/ds-Toast/useToast";

import ActionBar from "@/components/ActionBar";
import PageHeader from "@/components/PageHeader";
import SummaryList from "@/components/SummaryList";
import { projectName, projects } from "@/mocks";
import * as S from "./styles";

const HOUR_OPTIONS = Array.from({ length: 16 }, (_, index) => {
  const minutes = (index + 1) * 30;
  const label = minutes % 60 ? `${Math.floor(minutes / 60)}h30` : `${minutes / 60}h`;
  return { value: label, label };
});

export default function NewAppointment() {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState<"form" | "review">("form");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [projectId, setProjectId] = useState<string[]>([projects[0].id]);
  const [date, setDate] = useState<Date | null>(new Date(2026, 11, 18));
  const [hours, setHours] = useState<string[]>(["8h"]);
  const [description, setDescription] = useState("Desenvolvimento da tela de pedidos");

  const send = () => {
    setConfirmOpen(false);
    toast({ color: "success", title: "Seu registro foi enviado com sucesso" });
    router.push("/apontamentos");
  };

  return (
    <>
      <PageHeader
        title={step === "form" ? "Novo apontamento" : "Revisar apontamento"}
        description={step === "form" ? "Escolha o projeto e informe as horas do dia." : "Confira os dados antes de enviar."}
      />

      <S.Form>
        {step === "form" ? (
          <Card title="Dados do apontamento">
            <S.Fields>
              <Field
                input="select"
                label="Projeto"
                options={projects.map((project) => ({ value: project.id, label: project.name }))}
                value={projectId}
                onValueChange={setProjectId}
              />
              <Field input="date" label="Data" value={date} onValueChange={setDate} max={new Date(2026, 11, 18)} />
              <Field input="select" label="Quantidade de horas" options={HOUR_OPTIONS} value={hours} onValueChange={setHours} />
              <Field input="textarea" label="Descrição" value={description} onValueChange={setDescription} />
            </S.Fields>
          </Card>
        ) : (
          <Card title="Resumo">
            <SummaryList
              items={[
                { label: "Projeto", value: projectName(projectId[0]) },
                { label: "Data", value: date?.toLocaleDateString("pt-BR") },
                { label: "Horas", value: hours[0] },
                { label: "Descrição", value: description },
              ]}
            />
          </Card>
        )}

        <ActionBar>
          {step === "form" ? (
            <>
              <Button variant="secondary" onClick={() => router.push("/apontamentos")}>
                Cancelar
              </Button>
              <Button variant="accent" onClick={() => setStep("review")}>
                Continuar
              </Button>
            </>
          ) : (
            <>
              <Button variant="secondary" onClick={() => setStep("form")}>
                Editar
              </Button>
              <Button variant="accent" onClick={() => setConfirmOpen(true)}>
                Enviar
              </Button>
            </>
          )}
        </ActionBar>
      </S.Form>

      <Modal
        size="small"
        title="Enviar apontamento?"
        description="Você está enviando 1 apontamento. Depois de enviado, não é possível editar nem excluir."
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        actions={
          <>
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
              Cancelar
            </Button>
            <Button variant="accent" onClick={send}>
              Enviar
            </Button>
          </>
        }
      />
    </>
  );
}
