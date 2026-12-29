import { ManagerPackageEditor } from "@/components/dashboard/manager/package-editor";

export default async function EditPackagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ManagerPackageEditor key={id} id={id} />;
}
