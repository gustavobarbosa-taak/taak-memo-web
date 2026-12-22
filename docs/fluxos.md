# Fluxos do Taak Memo

Mapeamento do app mobile (`labs-taaker-hub-app`) usado como base para a versão web.

## Fluxograma

```mermaid
flowchart TD
  Login["Login<br/>Google + Salesforce"] --> Abas

  subgraph Abas["Abas principais"]
    Home["Apontamentos<br/>dias e projetos"]
    Hub["Minhas solicitações<br/>status e progresso"]
  end

  Abas --> Perfil["Perfil<br/>problema, termos, sair"]
  Abas --> Add["Adicionar (+)"]

  Add --> Apont["Apontamento<br/>projeto, data, horas"]
  Add --> HE["Hora extra<br/>data e horários"]
  Add --> Reemb["Reembolso<br/>itens e comprovantes"]

  Apont --> Revisao["Revisão + confirmação"] --> Home
  HE --> Rascunho["Rascunho ou envio para aprovação"]
  Reemb --> Rascunho
  Rascunho --> Hub
  Hub --> Progresso["Progresso da solicitação<br/>Rascunho → Enviado → Em aprovação → Aprovado/Reprovado"]
  Perfil -->|Sair da conta| Login
```

## Telas: app mobile → web

| App mobile | Web (rota) | Situação |
|---|---|---|
| Login | `/login` | mock |
| Home (aba Apontamentos) | `/apontamentos` | mock |
| AppointmentProjectSelect + AppointmentForm + AppointmentDetails (confirm) | `/apontamentos/novo` | mock (formulário e revisão na mesma rota) |
| ExpenseHub (aba Minhas solicitações) | `/solicitacoes` | mock |
| RefundProgress | `/solicitacoes/[id]` | mock |
| NewExpenseSketch + NewExpenseItemForm + NewExpenseRevision | `/reembolso/novo` | mock (itens num Drawer) |
| NewExpenseExtraHour + ExtraHourDraftSummary | `/hora-extra/nova` | mock |
| Profile | `/perfil` | mock |
| AddSheet | Modal "Adicionar" no topo | mock |
| ReportProblem, TermsAndPrivacy, DevicePermissions, Feedback, Onboarding | — | ainda não feitas |

## Regras de negócio que as telas reais vão precisar

- Status da solicitação: `Draft`, `Submitted`, `In Approval`, `Approved`, `Rejected`.
- RecordType: `Refund` (rosa) e `ExtraHours` (verde).
- Apontamento enviado não pode ser editado nem excluído.
- Estagiários: jornada de 6h e sem hora extra; demais: 8h, com confirmação acima de 8h.
- Reembolso: comprovante obrigatório; "Certificação" e "Plataforma IA" travam o projeto em "TAAK - RH/Financeiro".
- Hora extra que passa da meia-noite é dividida em dois registros.
