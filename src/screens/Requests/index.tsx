"use client";

import Link from "next/link";
import { useState } from "react";
import { Alert } from "@components/DesignSystem/ds-Alert";
import { Button } from "@components/DesignSystem/ds-Button";
import { EmptyState } from "@components/DesignSystem/ds-EmptyState";
import { Icon } from "@components/DesignSystem/ds-Icon";
import { Modal } from "@components/DesignSystem/ds-Modal";
import { Table, type TableColumn } from "@components/DesignSystem/ds-Table";
import { Tab, TabList, Tabs } from "@components/DesignSystem/ds-Tabs";
import { Tag } from "@components/DesignSystem/ds-Tag";
import { useToast } from "@components/DesignSystem/ds-Toast/useToast";

import PageHeader from "@/components/PageHeader";
import RecordIcon from "@/components/RecordIcon";
import {
  formatDate,
  projectName,
  recordTypeInfo,
  requestStatuses,
  requestTotal,
  requests,
  statusInfo,
  type Request,
  type RequestStatus,
} from "@/mocks";
import * as S from "./styles";

const COLUMNS: TableColumn<Request>[] = [
  {
    key: "title",
    label: "Solicitação",
    width: "34%",
    render: (request) => (
      <Link href={`/solicitacoes/${request.id}`}>
        <S.TitleCell>
          <RecordIcon icon={recordTypeInfo[request.type].icon} color={recordTypeInfo[request.type].color} size={28} />
          {request.title}
        </S.TitleCell>
      </Link>
    ),
  },
  { key: "type", label: "Tipo", render: (request) => recordTypeInfo[request.type].label },
  { key: "project", label: "Projeto", render: (request) => projectName(request.projectId) },
  { key: "date", label: "Data", render: (request) => formatDate(request.date) },
  { key: "total", label: "Total", align: "end", render: (request) => requestTotal(request) },
  {
    key: "status",
    label: "Status",
    render: (request) => (
      <Tag tone="light" color={statusInfo[request.status].color}>
        {statusInfo[request.status].label}
      </Tag>
    ),
  },
];

export default function Requests() {
  const { toast } = useToast();
  const [status, setStatus] = useState<RequestStatus>("Draft");
  const [confirmOpen, setConfirmOpen] = useState(false);

  const rows = requests.filter((request) => request.status === status);
  const drafts = requests.filter((request) => request.status === "Draft");

  const sendDrafts = () => {
    setConfirmOpen(false);
    toast({ color: "success", title: "Rascunhos enviados para aprovação" });
  };

  return (
    <>
      <PageHeader title="Minhas solicitações" description="Reembolsos e horas extras, do rascunho à aprovação." />

      <S.Stack>
        <Tabs variant="primary" value={status} onValueChange={(value) => setStatus(value as RequestStatus)}>
          <TabList aria-label="Status das solicitações">
            {requestStatuses.map((item) => (
              <Tab key={item} value={item}>
                {statusInfo[item].label}
              </Tab>
            ))}
          </TabList>
        </Tabs>

        {status === "Draft" && drafts.length > 0 && (
          <Alert
            title={`Enviar ${drafts.length} rascunhos?`}
            description={drafts.map((draft) => `${draft.title} (${requestTotal(draft)})`).join(" • ")}
            action="Enviar"
            onAction={() => setConfirmOpen(true)}
          />
        )}

        <Table
          columns={COLUMNS}
          rows={rows}
          rowKey={(request) => request.id}
          rowLabel={(request) => request.title}
          emptyState={
            <EmptyState
              media={<Icon name="receipt" size={40} />}
              title={`Você não possui registros em ${statusInfo[status].label}`}
              description="Use o botão Adicionar para criar um reembolso ou uma hora extra."
            />
          }
        />
      </S.Stack>

      <Modal
        size="small"
        title="Enviar rascunhos?"
        description={`${drafts.length} solicitações vão para aprovação do gestor do projeto.`}
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        actions={
          <>
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
              Cancelar
            </Button>
            <Button variant="accent" onClick={sendDrafts}>
              Enviar
            </Button>
          </>
        }
      />
    </>
  );
}
