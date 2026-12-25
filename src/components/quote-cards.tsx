import { Card, CardContent } from "@/components/ui/card";

interface QuoteCardsProps {
  quotes: { text: string; author: string; role: string; url: string }[];
}

export function QuoteCards({ quotes }: QuoteCardsProps) {
  return (
    <div className={`grid gap-4 ${quotes.length > 1 ? "md:grid-cols-2" : ""}`}>
      {quotes.map((quote) => (
        <Card key={quote.author} className="bg-card/50">
          <CardContent className="pt-6">
            <blockquote
              cite={quote.url}
              className="text-sm text-foreground/90 leading-relaxed italic mb-4"
            >
              &ldquo;{quote.text}&rdquo;
            </blockquote>
            <p className="text-sm font-semibold">{quote.author}</p>
            <a
              href={quote.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground underline underline-offset-2 hover:text-primary"
            >
              {quote.role}
            </a>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
