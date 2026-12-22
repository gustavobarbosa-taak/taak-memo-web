"use client";

import { useRouter } from "next/navigation";
import { Icon, type IconName } from "@components/DesignSystem/ds-Icon";
import { Modal } from "@components/DesignSystem/ds-Modal";

import RecordIcon from "@/components/RecordIcon";
import { memoColors } from "@/theme";
import * as S from "./styles";

const OPTIONS: { href: string; label: string; hint: string; icon: IconName; color: string }[] = [
  { href: "/apontamentos/novo", label: "Projetos", hint: "Registrar horas trabalhadas", icon: "briefcase", color: memoColors.primary },
  { href: "/hora-extra/nova", label: "Hora Extra", hint: "Horas fora da jornada", icon: "timer", color: memoColors.extraHour },
  { href: "/reembolso/novo", label: "Reembolso", hint: "Despesas com comprovante", icon: "receipt", color: memoColors.refund },
];

type AddMenuProps = { open: boolean; onOpenChange: (open: boolean) => void };

export default function AddMenu({ open, onOpenChange }: AddMenuProps) {
  const router = useRouter();

  const go = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  return (
    <Modal size="small" title="Adicionar" description="O que você quer registrar?" open={open} onOpenChange={onOpenChange} showClose>
      <S.List>
        {OPTIONS.map((option) => (
          <li key={option.href}>
            <S.Option type="button" onClick={() => go(option.href)}>
              <RecordIcon icon={option.icon} color={option.color} />
              <S.Texts>
                <S.Label>{option.label}</S.Label>
                <S.Hint>{option.hint}</S.Hint>
              </S.Texts>
              <Icon name="chevron-right" />
            </S.Option>
          </li>
        ))}
      </S.List>
    </Modal>
  );
}
