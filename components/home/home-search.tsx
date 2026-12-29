import { Search } from "lucide-react";
import { Container } from "@/components/ui";

export default function HomeSearch() {
  return (
    <Container className="relative z-10 -mt-12 sm:-mt-14">
      <form action="/packages" method="get" className="shadow-luxury-lg mx-auto grid max-w-5xl items-end gap-3 rounded-lg border border-sage bg-ivory-surface p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-12">
        <label className="grid gap-2 text-sm font-semibold text-ink-muted lg:col-span-4">
          Occasion
          <select name="category" defaultValue="" className="ui-input font-medium text-ink">
            <option value="">All Catering Styles</option>
            <option value="wedding">Wedding</option>
            <option value="corporate">Corporate</option>
            <option value="birthday">Birthday</option>
            <option value="outdoor">Outdoor</option>
            <option value="family">Family</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink-muted lg:col-span-3">
          Event Date
          <input type="date" name="date" className="ui-input font-medium text-ink" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink-muted lg:col-span-2">
          Guests
          <input type="number" name="guests" min="1" max="100000" defaultValue="120" className="ui-input font-medium text-ink" />
        </label>
        <button type="submit" className="ui-button ui-button--primary min-h-11 lg:col-span-3">
          <Search size={19} aria-hidden="true" /> Find Packages
        </button>
      </form>
    </Container>
  );
}
