import { Container } from "@/components/ui";
import { LoadingState } from "@/components/ui/async-states";

export default function Loading() {
  return (
    <Container className="min-h-[55vh] py-16">
      <LoadingState message="Loading page..." />
    </Container>
  );
}
