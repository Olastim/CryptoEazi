import { cryptocurrencies } from '@/lib/data';
import { PageHeader } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ArrowUp, ArrowDown } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="Dashboard" />
      <main className="flex-1 space-y-4 p-4 md:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Market Overview</CardTitle>
            <CardDescription>
              Live prices for major cryptocurrencies.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                  <TableHead className="hidden sm:table-cell text-right">
                    24h Change
                  </TableHead>
                  <TableHead className="hidden md:table-cell text-right">
                    Market Cap
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cryptocurrencies.map((crypto) => (
                  <TableRow key={crypto.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <crypto.icon className="w-8 h-8 p-1.5 bg-secondary text-primary rounded-full" />
                        <div>
                          <div className="font-medium">{crypto.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {crypto.symbol}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      ${crypto.price.toLocaleString('en-US')}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-right">
                      <Badge
                        variant="outline"
                        className={cn(
                          'font-medium flex items-center justify-end gap-1 w-24',
                          crypto.change24h > 0
                            ? 'text-green-400 border-green-400/20 bg-green-500/10'
                            : 'text-red-400 border-red-400/20 bg-red-500/10'
                        )}
                      >
                        {crypto.change24h > 0 ? (
                          <ArrowUp className="h-3 w-3" />
                        ) : (
                          <ArrowDown className="h-3 w-3" />
                        )}
                        {Math.abs(crypto.change24h).toFixed(2)}%
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-right">
                      ${(crypto.marketCap / 1_000_000_000).toFixed(2)}B
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}