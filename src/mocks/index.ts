import type { TagColor } from "@components/DesignSystem/ds-Tag";

import { memoColors } from "@/theme";

export const currentUser = {
  name: "Ana Souza",
  email: "ana.souza@taak.com.br",
  role: "Consultora",
};

export type Project = { id: string; name: string };

export const projects: Project[] = [
  { id: "p1", name: "Portal do Cliente" },
  { id: "p2", name: "App Logística" },
  { id: "p3", name: "TAAK - Interno" },
  { id: "p4", name: "Ausência Justificada" },
];

export const projectName = (id: string) => projects.find((project) => project.id === id)?.name ?? "";

export type Appointment = {
  id: string;
  projectId: string;
  date: string;
  hours: number;
  description: string;
};

export const appointments: Appointment[] = [
  { id: "a1", projectId: "p1", date: "2026-12-14", hours: 8, description: "Sprint review e ajustes no checkout" },
  { id: "a2", projectId: "p1", date: "2026-12-15", hours: 6, description: "Integração com o gateway de pagamento" },
  { id: "a3", projectId: "p3", date: "2026-12-15", hours: 2, description: "Reunião de alinhamento" },
  { id: "a4", projectId: "p2", date: "2026-12-16", hours: 8, description: "Mapa de entregas" },
  { id: "a5", projectId: "p1", date: "2026-12-17", hours: 8, description: "Correções de bugs" },
  { id: "a6", projectId: "p2", date: "2026-12-18", hours: 4, description: "Testes de rota" },
  { id: "a7", projectId: "p4", date: "2026-12-18", hours: 4, description: "Consulta médica" },
];

export const monthHours = {
  worked: 120,
  expected: 168,
  byProject: [
    { projectId: "p1", hours: 72 },
    { projectId: "p2", hours: 36 },
    { projectId: "p3", hours: 8 },
    { projectId: "p4", hours: 4 },
  ],
};

export type RequestStatus = "Draft" | "Submitted" | "In Approval" | "Approved" | "Rejected";
export type RecordType = "Refund" | "ExtraHours";

export const statusInfo: Record<RequestStatus, { label: string; color: TagColor }> = {
  Draft: { label: "Rascunho", color: "grey" },
  Submitted: { label: "Enviado", color: "blue" },
  "In Approval": { label: "Em aprovação", color: "yellow" },
  Approved: { label: "Aprovado", color: "green" },
  Rejected: { label: "Reprovado", color: "red" },
};

export const requestStatuses = Object.keys(statusInfo) as RequestStatus[];

export const recordTypeInfo: Record<RecordType, { label: string; color: string; icon: "receipt" | "timer" }> = {
  Refund: { label: "Reembolso", color: memoColors.refund, icon: "receipt" },
  ExtraHours: { label: "Hora extra", color: memoColors.extraHour, icon: "timer" },
};

export type Category = { id: string; name: string; group: string; color: string };

export const categories: Category[] = [
  { id: "breakfast", name: "Café da manhã", group: "Alimentação", color: memoColors.food },
  { id: "lunch", name: "Almoço", group: "Alimentação", color: memoColors.food },
  { id: "dinner", name: "Jantar", group: "Alimentação", color: memoColors.food },
  { id: "uber", name: "Uber / Taxi", group: "Transporte", color: memoColors.transport },
  { id: "car", name: "Carro próprio", group: "Transporte", color: memoColors.transport },
  { id: "parking", name: "Estacionamento", group: "Transporte", color: memoColors.transport },
  { id: "toll", name: "Pedágio", group: "Transporte", color: memoColors.refund },
  { id: "lodging", name: "Hospedagem", group: "Hospedagem", color: memoColors.extraHour },
  { id: "certification", name: "Certificação", group: "Outros", color: memoColors.other },
  { id: "other", name: "Outras despesas", group: "Outros", color: memoColors.other },
];

export const categoryById = (id: string) => categories.find((category) => category.id === id);

export type RequestItem = {
  id: string;
  date: string;
  description: string;
  categoryId?: string;
  amount?: number;
  start?: string;
  end?: string;
};

export type Request = {
  id: string;
  type: RecordType;
  title: string;
  projectId: string;
  status: RequestStatus;
  date: string;
  items: RequestItem[];
  rejectionReason?: string;
};

export const requests: Request[] = [
  {
    id: "r1",
    type: "Refund",
    title: "Visita ao cliente em Campinas",
    projectId: "p1",
    status: "Draft",
    date: "2026-12-16",
    items: [
      { id: "i1", date: "2026-12-16", description: "Almoço com o time do cliente", categoryId: "lunch", amount: 86.5 },
      { id: "i2", date: "2026-12-16", description: "Ida e volta", categoryId: "uber", amount: 142.3 },
    ],
  },
  {
    id: "r2",
    type: "ExtraHours",
    title: "HE Portal do Cliente",
    projectId: "p1",
    status: "Draft",
    date: "2026-12-12",
    items: [{ id: "i3", date: "2026-12-12", description: "Deploy fora do horário", start: "19:00", end: "22:30" }],
  },
  {
    id: "r3",
    type: "Refund",
    title: "Certificação AWS",
    projectId: "p3",
    status: "In Approval",
    date: "2026-12-05",
    items: [{ id: "i4", date: "2026-12-05", description: "Prova Solutions Architect", categoryId: "certification", amount: 780 }],
  },
  {
    id: "r4",
    type: "ExtraHours",
    title: "HE App Logística",
    projectId: "p2",
    status: "Submitted",
    date: "2026-12-10",
    items: [
      { id: "i5", date: "2026-12-09", description: "Virada de versão", start: "20:00", end: "23:00" },
      { id: "i6", date: "2026-12-10", description: "Monitoramento", start: "19:00", end: "21:00" },
    ],
  },
  {
    id: "r5",
    type: "Refund",
    title: "Hospedagem Rio de Janeiro",
    projectId: "p2",
    status: "Approved",
    date: "2026-11-28",
    items: [{ id: "i7", date: "2026-11-27", description: "2 diárias", categoryId: "lodging", amount: 640 }],
  },
  {
    id: "r6",
    type: "Refund",
    title: "Estacionamento shopping",
    projectId: "p1",
    status: "Rejected",
    date: "2026-11-20",
    rejectionReason: "Comprovante ilegível. Envie uma nova foto.",
    items: [{ id: "i8", date: "2026-11-20", description: "Reunião presencial", categoryId: "parking", amount: 38 }],
  },
];

export const requestById = (id: string) => requests.find((request) => request.id === id);

function minutesBetween(start: string, end: string) {
  const [startHour, startMinute] = start.split(":").map(Number);
  const [endHour, endMinute] = end.split(":").map(Number);
  return endHour * 60 + endMinute - (startHour * 60 + startMinute);
}

export function formatCurrency(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function formatHours(totalMinutes: number) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return minutes ? `${hours}h${String(minutes).padStart(2, "0")}` : `${hours}h`;
}

export function formatDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}

/** Reembolso soma valores; hora extra soma o tempo entre início e fim de cada item. */
export function requestTotal(request: Request) {
  if (request.type === "Refund") {
    return formatCurrency(request.items.reduce((sum, item) => sum + (item.amount ?? 0), 0));
  }
  return formatHours(request.items.reduce((sum, item) => sum + minutesBetween(item.start ?? "0:00", item.end ?? "0:00"), 0));
}

export function itemValue(request: Request, item: RequestItem) {
  if (request.type === "Refund") return formatCurrency(item.amount ?? 0);
  return `${item.start} às ${item.end}`;
}
