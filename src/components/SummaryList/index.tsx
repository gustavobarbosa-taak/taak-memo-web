import { Fragment, type ReactNode } from "react";

import * as S from "./styles";

type SummaryListProps = { items: { label: string; value: ReactNode }[] };

export default function SummaryList({ items }: SummaryListProps) {
  return (
    <S.List>
      {items.map((item) => (
        <Fragment key={item.label}>
          <S.Term>{item.label}</S.Term>
          <S.Value>{item.value}</S.Value>
        </Fragment>
      ))}
    </S.List>
  );
}
