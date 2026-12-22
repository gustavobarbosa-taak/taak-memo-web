"use client";

import { Card } from "@components/DesignSystem/ds-Card";
import { Stepper, StepperStep } from "@components/DesignSystem/ds-Stepper";
import { Table, type TableColumn } from "@components/DesignSystem/ds-Table";
import { Tag } from "@components/DesignSystem/ds-Tag";

import PageHeader from "@/components/PageHeader";
import RecordIcon from "@/components/RecordIcon";
import SummaryList from "@/components/SummaryList";
import {
  categoryById,
  formatDate,
  itemValue,
  projectName,
  recordTypeInfo,
  requestTotal,
  statusInfo,
  type Request,
  type RequestItem,
  type RequestStatus,
} from "@/mocks";
import * as S from "./styles";

const STEP_INDEX: Record<RequestStatus, number> = {
  Draft: 0,
  Submitted: 1,
  "In Approval": 2,
  Approved: 3,
  Rejected: 3,
};

function stepStatus(request: Request, index: number) {
  const current = STEP_INDEX[request.status];
  if (request.status === "Rejected" && index === current) return "late";
  if (request.status === "Approved" || index < current) return "complete";
  return index === current ? "current" : "pending";
}

export default function RequestDetails({ request }: { request: Request }) {
  const type = recordTypeInfo[request.type];
  const finalLabel = request.status === "Rejected" ? "Reprovado" : "Aprovado";

  const columns: TableColumn<RequestItem>[] = [
    { key: "date", label: "Data", render: (item) => formatDate(item.date) },
    {
      key: "description",
      label: request.type === "Refund" ? "Categoria" : "Descrição",
      render: (item) => {
        const category = item.categoryId ? categoryById(item.categoryId) : undefined;
        return category ? (
          <S.ItemCell>
            <RecordIcon icon="receipt" color={category.color} size={24} />
            {category.name}
          </S.ItemCell>
        ) : (
          item.description
        );
      },
    },
    { key: "value", label: request.type === "Refund" ? "Valor" : "Horário", align: "end", render: (item) => itemValue(request, item) },
  ];

  return (
    <>
      <PageHeader
        title={request.title}
        description={type.label}
        actions={
          <Tag tone="light" size="large" color={statusInfo[request.status].color}>
            {statusInfo[request.status].label}
          </Tag>
        }
      />

      <S.Layout>
        <Card title="Progresso">
          <Stepper orientation="vertical">
            {["Rascunho", "Enviado", "Em aprovação", finalLabel].map((label, index) => (
              <StepperStep
                key={label}
                label={label}
                status={stepStatus(request, index)}
                description={request.status === "Rejected" && index === 3 ? request.rejectionReason : undefined}
              />
            ))}
          </Stepper>
        </Card>

        <S.Column>
          <Card title="Informações">
            <SummaryList
              items={[
                { label: "Projeto", value: projectName(request.projectId) },
                { label: "Criado em", value: formatDate(request.date) },
                { label: "Itens", value: request.items.length },
              ]}
            />
          </Card>

          <Table title="Itens" columns={columns} rows={request.items} rowKey={(item) => item.id} />

          <Card title="Resumo">
            <S.Total>Total {requestTotal(request)}</S.Total>
          </Card>
        </S.Column>
      </S.Layout>
    </>
  );
}
