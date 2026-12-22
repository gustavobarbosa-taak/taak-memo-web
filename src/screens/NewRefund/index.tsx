"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@components/DesignSystem/ds-Button";
import { Card } from "@components/DesignSystem/ds-Card";
import { Drawer } from "@components/DesignSystem/ds-Drawer";
import { Field } from "@components/DesignSystem/ds-Field";
import { Icon } from "@components/DesignSystem/ds-Icon";
import { Modal } from "@components/DesignSystem/ds-Modal";
import { Table, type TableColumn } from "@components/DesignSystem/ds-Table";
import { useToast } from "@components/DesignSystem/ds-Toast/useToast";

import ActionBar from "@/components/ActionBar";
import PageHeader from "@/components/PageHeader";
import RecordIcon from "@/components/RecordIcon";
import { categories, categoryById, formatCurrency, formatDate, projects, requests, type RequestItem } from "@/mocks";
import * as S from "./styles";

const ITEM_COLUMNS: TableColumn<RequestItem>[] = [
  { key: "date", label: "Data", render: (item) => formatDate(item.date) },
  {
    key: "category",
    label: "Categoria",
    render: (item) => {
      const category = categoryById(item.categoryId ?? "");
      return (
        <S.ItemCell>
          <RecordIcon icon="receipt" color={category?.color ?? ""} size={24} />
          {category?.name}
        </S.ItemCell>
      );
    },
  },
  { key: "description", label: "Descrição", render: (item) => item.description },
  { key: "amount", label: "Valor", align: "end", render: (item) => formatCurrency(item.amount ?? 0) },
];

const categoryOptions = categories.map((category) => ({ value: category.id, label: category.name, description: category.group }));

export default function NewRefund() {
  const router = useRouter();
  const { toast } = useToast();
  const [items, setItems] = useState<RequestItem[]>(requests[0].items);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [newCategory, setNewCategory] = useState<string[]>(["dinner"]);
  const [newAmount, setNewAmount] = useState("54,90");
  const [newDescription, setNewDescription] = useState("Jantar após a entrega");

  const total = items.reduce((sum, item) => sum + (item.amount ?? 0), 0);

  const addItem = () => {
    setItems((current) => [
      ...current,
      {
        id: `new-${current.length}`,
        date: "2026-12-17",
        categoryId: newCategory[0],
        amount: Number(newAmount.replace(".", "").replace(",", ".")) || 0,
        description: newDescription,
      },
    ]);
    setDrawerOpen(false);
  };

  const finish = (message: string) => {
    setConfirmOpen(false);
    toast({ color: "success", title: message });
    router.push("/solicitacoes");
  };

  return (
    <>
      <PageHeader title="Adicionar reembolso" description="Agrupe as despesas de uma viagem ou evento num só pedido." />

      <S.Form>
        <Card title="Informações">
          <S.Fields>
            <Field input="text" label="Título" defaultValue="Visita ao cliente em Campinas" maxLength={40} />
            <Field
              input="select"
              label="Projeto"
              options={projects.map((project) => ({ value: project.id, label: project.name }))}
              defaultValue={[projects[0].id]}
            />
            <Field input="select" label="Categoria principal" options={categoryOptions} defaultValue={["lunch"]} />
          </S.Fields>
        </Card>

        <Table
          title="Itens"
          toolbar={
            <Button size="small" variant="outline" prefix={<Icon name="plus" />} onClick={() => setDrawerOpen(true)}>
              Adicionar item
            </Button>
          }
          columns={ITEM_COLUMNS}
          rows={items}
          rowKey={(item) => item.id}
        />

        <Card title="Resumo">
          <S.Total>Total {formatCurrency(total)}</S.Total>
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

      <Drawer
        title="Novo item"
        description="O comprovante é obrigatório no envio."
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        actions={
          <>
            <Button variant="secondary" onClick={() => setDrawerOpen(false)}>
              Cancelar
            </Button>
            <Button variant="accent" onClick={addItem}>
              Adicionar
            </Button>
          </>
        }
      >
        <S.DrawerFields>
          <Field input="select" label="Categoria" options={categoryOptions} value={newCategory} onValueChange={setNewCategory} />
          <Field input="date" label="Data" defaultValue={new Date(2026, 11, 17)} />
          <Field input="text" label="Valor (R$)" value={newAmount} onValueChange={setNewAmount} />
          <Field input="textarea" label="Descrição" value={newDescription} onValueChange={setNewDescription} />
        </S.DrawerFields>
      </Drawer>

      <Modal
        size="small"
        title="Enviar reembolso?"
        description={`${items.length} itens, total de ${formatCurrency(total)}. Depois de enviado, o pedido segue para aprovação.`}
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        actions={
          <>
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
              Cancelar
            </Button>
            <Button variant="accent" onClick={() => finish("Reembolso enviado para aprovação")}>
              Enviar
            </Button>
          </>
        }
      />
    </>
  );
}
