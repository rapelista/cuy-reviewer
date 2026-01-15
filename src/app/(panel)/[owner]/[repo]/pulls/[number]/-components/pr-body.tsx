import { Badge } from '~/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import type { PullRequest } from '~/types/gitea/pull-request';

interface PRBodyProps {
  pullRequest: PullRequest;
}

export function PRBody({ pullRequest }: PRBodyProps) {
  return (
    <Card>
      <CardHeader className="border-b pb-4">
        <CardTitle>Description</CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        {pullRequest.body ? (
          <p className="whitespace-pre-wrap text-sm">{pullRequest.body}</p>
        ) : (
          <p className="text-muted-foreground text-sm italic">
            No description provided.
          </p>
        )}

        {pullRequest.labels && pullRequest.labels.length > 0 && (
          <div className="mt-4 border-t pt-4">
            <h4 className="mb-2 text-sm font-medium">Labels</h4>
            <div className="flex flex-wrap gap-2">
              {pullRequest.labels.map((label) => (
                <Badge
                  key={label.id}
                  style={{
                    backgroundColor: `#${label.color}`,
                    color: getContrastColor(label.color),
                  }}
                  variant="outline"
                >
                  {label.name}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function getContrastColor(hexColor: string): string {
  const r = parseInt(hexColor.slice(0, 2), 16);
  const g = parseInt(hexColor.slice(2, 4), 16);
  const b = parseInt(hexColor.slice(4, 6), 16);

  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  return luminance > 0.5 ? '#000000' : '#ffffff';
}
