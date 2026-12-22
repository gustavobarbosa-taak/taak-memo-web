declare module "*.svg" {
  import type { FunctionComponent, SVGAttributes } from "react";
  const ReactComponent: FunctionComponent<SVGAttributes<SVGElement>>;
  export default ReactComponent;
}

// O ds-Icon do labs-web-components usa a variável do Vite para avisar de ícone inexistente.
interface ImportMeta {
  readonly env: { readonly DEV: boolean };
}
