import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { Badge } from '~/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import type { PullRequest } from '~/types/gitea/pull-request';

// function resolveGiteaUrl(url: string | undefined): string | undefined {
//   if (!url) return url;

//   if (url.startsWith('/attachments') || url.startsWith('/avatars')) {
//     return `/api/gitea${url}`;
//   }

//   return url;
// }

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
          <div className="prose prose-sm dark:prose-invert max-w-none">
            <Markdown
              components={{
                // a: ({ children, href }) => (
                //   <a
                //     className="text-primary hover:underline"
                //     href={resolveGiteaUrl(href)}
                //     rel="noopener noreferrer"
                //     target="_blank"
                //   >
                //     {children}
                //   </a>
                // ),
                code: ({ children, className }) => {
                  const isInline = !className;

                  return isInline ? (
                    <code className="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">
                      {children}
                    </code>
                  ) : (
                    <code className={className}>{children}</code>
                  );
                },
                pre: ({ children }) => (
                  <pre className="bg-muted overflow-x-auto rounded-lg p-4">
                    {children}
                  </pre>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc space-y-1 pl-6">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal space-y-1 pl-6">{children}</ol>
                ),
                li: ({ children }) => <li className="text-sm">{children}</li>,
                h1: ({ children }) => (
                  <h1 className="mb-4 mt-6 text-2xl font-bold">{children}</h1>
                ),
                h2: ({ children }) => (
                  <h2 className="mb-3 mt-5 text-xl font-bold">{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="mb-2 mt-4 text-lg font-semibold">
                    {children}
                  </h3>
                ),
                p: ({ children }) => <p className="mb-3 text-sm">{children}</p>,
                blockquote: ({ children }) => (
                  <blockquote className="border-muted-foreground/30 border-l-4 pl-4 italic">
                    {children}
                  </blockquote>
                ),
                table: ({ children }) => (
                  <div className="my-4 overflow-x-auto">
                    <table className="min-w-full border-collapse border">
                      {children}
                    </table>
                  </div>
                ),
                th: ({ children }) => (
                  <th className="bg-muted border px-3 py-2 text-left text-sm font-semibold">
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td className="border px-3 py-2 text-sm">{children}</td>
                ),
                hr: () => <hr className="border-border my-4" />,
                // img: ({ src, alt }) => (
                //   <Image
                //     alt={alt || 'Alt'}
                //     className="my-4 max-w-full rounded-lg"
                //     height={100}
                //     src={resolveGiteaUrl(src?.toString()) || '#'}
                //     width={100}
                //   />
                // ),
              }}
              remarkPlugins={[remarkGfm]}
            >
              {pullRequest.body}
            </Markdown>
          </div>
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
