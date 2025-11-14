import { SearchComponent } from "./search-component";

export default function SearchPage() {
  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold mb-2 text-center font-headline">Explore Research</h1>
        <p className="text-muted-foreground text-center mb-8">
          Find research papers by keyword, author, or subject.
        </p>
        <SearchComponent />
      </div>
    </div>
  );
}
