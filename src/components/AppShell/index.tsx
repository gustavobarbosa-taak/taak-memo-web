"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Button } from "@components/DesignSystem/ds-Button";
import { Dropdown, DropdownItem } from "@components/DesignSystem/ds-Dropdown";
import { Icon, type IconName } from "@components/DesignSystem/ds-Icon";
import { SideNavigation, SideNavigationItem } from "@components/DesignSystem/ds-SideNavigation";
import { TopBar, TopBarAccount } from "@components/DesignSystem/ds-TopBar";

import AddMenu from "@/components/AddMenu";
import { currentUser } from "@/mocks";
import * as S from "./styles";

const NAV_ITEMS: { href: string; label: string; icon: IconName }[] = [
  { href: "/apontamentos", label: "Apontamentos", icon: "calendar" },
  { href: "/solicitacoes", label: "Minhas solicitações", icon: "receipt" },
  { href: "/perfil", label: "Perfil", icon: "user" },
];

const MONTHS = ["Outubro 2026", "Novembro 2026", "Dezembro 2026"];

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [month, setMonth] = useState(MONTHS[MONTHS.length - 1]);
  const [addOpen, setAddOpen] = useState(false);

  return (
    <S.Shell>
      <S.Nav>
        <SideNavigation
          brand={<S.Brand src="/brand/memo-logo.svg" alt="" />}
          appName="Memo"
          aria-label="Navegação principal"
        >
          {NAV_ITEMS.map((item) => (
            <SideNavigationItem
              key={item.href}
              as={Link}
              href={item.href}
              label={item.label}
              icon={item.icon}
              current={pathname.startsWith(item.href)}
            />
          ))}
        </SideNavigation>
      </S.Nav>

      <S.Main>
        <TopBar
          start={
            <Dropdown
              aria-label="Mês"
              onAction={setMonth}
              trigger={
                <Button variant="ghost" suffix={<Icon name="caret-down" />}>
                  {month}
                </Button>
              }
            >
              {MONTHS.map((item) => (
                <DropdownItem key={item} value={item}>
                  {item}
                </DropdownItem>
              ))}
            </Dropdown>
          }
          actions={
            <Button variant="accent" prefix={<Icon name="plus" />} onClick={() => setAddOpen(true)}>
              Adicionar
            </Button>
          }
          account={<TopBarAccount name={currentUser.name} onClick={() => router.push("/perfil")} />}
        />
        <S.Content>{children}</S.Content>
      </S.Main>

      <AddMenu open={addOpen} onOpenChange={setAddOpen} />
    </S.Shell>
  );
}
