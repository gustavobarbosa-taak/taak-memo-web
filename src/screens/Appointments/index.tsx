"use client";

import { useState } from "react";
import { Button } from "@components/DesignSystem/ds-Button";
import { Card } from "@components/DesignSystem/ds-Card";
import { EmptyState } from "@components/DesignSystem/ds-EmptyState";
import { Icon } from "@components/DesignSystem/ds-Icon";
import { Modal } from "@components/DesignSystem/ds-Modal";
import { StatCard } from "@components/DesignSystem/ds-StatCard";
import { Tag } from "@components/DesignSystem/ds-Tag";
import { useToast } from "@components/DesignSystem/ds-Toast/useToast";

import PageHeader from "@/components/PageHeader";
import RecordIcon from "@/components/RecordIcon";
import { appointments, monthHours, projectName, projects } from "@/mocks";
import { memoColors } from "@/theme";
import * as S from "./styles";

// Data fixa para o protótipo: os mocks são da semana de 13 a 19/12/2026.
const TODAY = "2026-12-18";
const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const WEEK = Array.from({ length: 7 }, (_, index) => `2026-12-${String(13 + index).padStart(2, "0")}`);

export default function Appointments() {
  const { toast } = useToast();
  const [selectedDay, setSelectedDay] = useState(TODAY);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const dayAppointments = appointments.filter((appointment) => appointment.date === selectedDay);
  const suggestedProject = projects[0];

  const sendSuggestion = () => {
    setConfirmOpen(false);
    toast({ color: "success", title: "Seu registro foi enviado com sucesso" });
  };

  return (
    <>
      <PageHeader title="Apontamentos" description="Registre e acompanhe suas horas de cada dia." />

      <S.Layout>
        <S.Column>
          <S.Week role="group" aria-label="Dias da semana">
            {WEEK.map((day, index) => (
              <S.Day
                key={day}
                type="button"
                $selected={day === selectedDay}
                disabled={day > TODAY}
                aria-pressed={day === selectedDay}
                onClick={() => setSelectedDay(day)}
              >
                <S.Weekday>{WEEKDAYS[index]}</S.Weekday>
                <S.DayNumber>{day.slice(-2)}</S.DayNumber>
              </S.Day>
            ))}
          </S.Week>

          <S.DayTitle>Registros do dia {selectedDay.split("-").reverse().join("/")}</S.DayTitle>

          {dayAppointments.length === 0 && (
            <Card
              title="Enviar 8h?"
              actions={
                <Button variant="accent" onClick={() => setConfirmOpen(true)}>
                  Enviar
                </Button>
              }
            >
              <S.Description>Você está alocado no {suggestedProject.name}. Registre o dia inteiro com um clique.</S.Description>
            </Card>
          )}

          {dayAppointments.map((appointment) => (
            <Card
              key={appointment.id}
              title={
                <S.ProjectRow>
                  <RecordIcon icon="briefcase" color={memoColors.primary} size={32} />
                  {projectName(appointment.projectId)}
                </S.ProjectRow>
              }
              titleAction={<Tag tone="light" color="blue">{appointment.hours}h</Tag>}
            >
              <S.Description>{appointment.description}</S.Description>
            </Card>
          ))}

          {dayAppointments.length === 0 && (
            <EmptyState
              media={<Icon name="calendar" size={40} />}
              title="Você não possui registros nessa data"
              description="Comece adicionando um novo pelo botão Adicionar."
            />
          )}
        </S.Column>

        <S.Column>
          <StatCard
            label="Total de horas mensais"
            value={`${monthHours.worked}h/${monthHours.expected}h`}
            progress={Math.round((monthHours.worked / monthHours.expected) * 100)}
            progressLabel="Meta do mês"
          />
          <Card title="Horas por projeto">
            <S.Breakdown>
              {monthHours.byProject.map((item) => (
                <S.ProjectRow as="li" key={item.projectId}>
                  <RecordIcon icon="briefcase" color={memoColors.primary} size={28} />
                  <S.ProjectName>{projectName(item.projectId)}</S.ProjectName>
                  <Tag tone="light" color="grey">{item.hours}h</Tag>
                </S.ProjectRow>
              ))}
            </S.Breakdown>
          </Card>
        </S.Column>
      </S.Layout>

      <Modal
        size="small"
        title="Enviar apontamento?"
        description="Depois de enviado, não é possível editar nem excluir."
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        actions={
          <>
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
              Cancelar
            </Button>
            <Button variant="accent" onClick={sendSuggestion}>
              Enviar
            </Button>
          </>
        }
      />
    </>
  );
}
