import { PublishForm } from "./publish-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function PublishPage() {
  return (
    <div className="container py-12">
      <div className="mx-auto max-w-3xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-headline">Publish Your Paper</CardTitle>
            <CardDescription>
              Fill in the details below to submit your research paper. Your paper will be published instantly upon submission.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <PublishForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
