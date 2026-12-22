"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@components/DesignSystem/ds-Button";
import { Card } from "@components/DesignSystem/ds-Card";
import { Icon, type IconName } from "@components/DesignSystem/ds-Icon";
import { Modal } from "@components/DesignSystem/ds-Modal";
import { User } from "@components/DesignSystem/ds-User";

import PageHeader from "@/components/PageHeader";
import { currentUser } from "@/mocks";
import * as S from "./styles";

const SETTINGS: { label: string; icon: IconName }[] = [
  { label: "Permissões do dispositivo", icon: "shield" },
  { label: "Tutorial", icon: "help" },
  { label: "Relatar um problema", icon: "chat" },
  { label: "Termos de Uso", icon: "file" },
];

export default function Profile() {
  const router = useRouter();
  const [logoutOpen, setLogoutOpen] = useState(false);

  return (
    <>
      <PageHeader title="Perfil" />

      <S.Stack>
        <Card>
          <User size="large" name={currentUser.name} description={`${currentUser.email} • ${currentUser.role}`} />
        </Card>

        <Card title="Configurações">
          <S.Settings>
            {SETTINGS.map((setting) => (
              <li key={setting.label}>
                <S.Setting type="button">
                  <Icon name={setting.icon} size={20} />
                  <S.SettingLabel>{setting.label}</S.SettingLabel>
                  <Icon name="chevron-right" />
                </S.Setting>
              </li>
            ))}
            <li>
              <S.Setting type="button" $danger onClick={() => setLogoutOpen(true)}>
                <Icon name="logout" size={20} />
                <S.SettingLabel>Sair da conta</S.SettingLabel>
              </S.Setting>
            </li>
          </S.Settings>
        </Card>
      </S.Stack>

      <Modal
        size="small"
        role="alertdialog"
        title="Sair da conta?"
        description="Você vai precisar entrar com o Google de novo."
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        actions={
          <>
            <Button variant="secondary" onClick={() => setLogoutOpen(false)}>
              Voltar
            </Button>
            <Button variant="danger" onClick={() => router.push("/login")}>
              Sair
            </Button>
          </>
        }
      />
    </>
  );
}
