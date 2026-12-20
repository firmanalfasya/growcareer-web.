import { JobDetailClient } from '@/components/JobDetailClient';

export default function DetailLowonganByIdPage({
  params,
}: {
  params: { id: string };
}) {
  return <JobDetailClient jobId={params.id} />;
}

