import { notFound } from "next/navigation";
import { Suspense } from "react";

import { requestById, requests } from "@/mocks";
import RequestDetails from "@/screens/RequestDetails";

export function generateStaticParams() {
  return requests.map((request) => ({ id: request.id }));
}

async function RequestDetailsContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const request = requestById(id);
  if (!request) notFound();
  return <RequestDetails request={request} />;
}

export default function RequestDetailsPage({ params }: PageProps<"/solicitacoes/[id]">) {
  return (
    <Suspense>
      <RequestDetailsContent params={params} />
    </Suspense>
  );
}
