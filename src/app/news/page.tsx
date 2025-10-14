import Image from 'next/image';
import { newsArticles } from '@/lib/data';
import { PageHeader } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function NewsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="Market News" />
      <main className="flex-1 space-y-4 p-4 md:p-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {newsArticles.map((article) => (
            <Card key={article.id} className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300 bg-secondary/30 hover:bg-secondary/60">
              <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                  <Image
                    src={article.imageUrl}
                    alt={article.title}
                    fill={true}
                    objectFit="cover"
                    data-ai-hint={article.imageHint}
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6 flex-grow">
                <CardTitle className="mb-2 text-lg">{article.title}</CardTitle>
                <CardDescription className="text-muted-foreground">{article.summary}</CardDescription>
              </CardContent>
              <CardFooter className="flex justify-between items-center text-xs text-muted-foreground p-6 pt-0">
                <span>{article.source}</span>
                <span>{article.publishedAt}</span>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}