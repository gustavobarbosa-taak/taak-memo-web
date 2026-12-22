import { Icon, type IconName } from "@components/DesignSystem/ds-Icon";

import * as S from "./styles";

type RecordIconProps = { icon: IconName; color: string; size?: number };

export default function RecordIcon({ icon, color, size = 36 }: RecordIconProps) {
  return (
    <S.Square $color={color} $size={size}>
      <Icon name={icon} size={Math.round(size / 2)} />
    </S.Square>
  );
}
