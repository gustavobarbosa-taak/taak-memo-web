"use client";

import { useRouter } from "next/navigation";
import { Button } from "@components/DesignSystem/ds-Button";

import * as S from "./styles";

export default function Login() {
  const router = useRouter();

  return (
    <S.Page>
      <S.Art aria-hidden="true" />
      <S.Panel>
        <S.Logo src="/brand/memo-full-logo-white.svg" alt="Taak Memo" />

        <S.Body>
          <S.Title>Menos planilha, mais praticidade.</S.Title>
          <S.Subtitle>O jeito mais rápido e inteligente de registrar suas horas, despesas e atividades do dia.</S.Subtitle>
          <Button variant="secondary" size="large" onClick={() => router.push("/apontamentos")}>
            Continuar com o Google
          </Button>
          <S.Terms>
            Ao continuar, você aceita nossos <a href="#">Termos de Uso</a> e confirma que leu nossa{" "}
            <a href="#">Política de Privacidade</a>.
          </S.Terms>
        </S.Body>

        <S.PoweredBy src="/brand/powered-by-taak.svg" alt="powered by TAAK" />
      </S.Panel>
    </S.Page>
  );
}
