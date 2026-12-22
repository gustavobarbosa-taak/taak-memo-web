import type { ReactNode } from "react";

import * as S from "./styles";

type PageHeaderProps = { title: ReactNode; description?: ReactNode; actions?: ReactNode };

export default function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <S.Header>
      <S.Texts>
        <S.Title>{title}</S.Title>
        {description && <S.Description>{description}</S.Description>}
      </S.Texts>
      {actions && <S.Actions>{actions}</S.Actions>}
    </S.Header>
  );
}
