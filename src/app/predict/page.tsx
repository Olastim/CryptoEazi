'use client';

import { useFormState, useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/layout/header';
import { getPricePrediction, PredictionState } from './actions';
import { cryptocurrencies } from '@/lib/data';
import { Bot, Cpu, TrendingUp } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

const initialState: PredictionState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Cpu className="mr-2 h-4 w-4 animate-spin" />
          Predicting...
        </>
      ) : (
        <>
          <Bot className="mr-2 h-4 w-4" />
          Predict Price
        </>
      )}
    </Button>
  );
}

export default function PredictPage() {
  const [state, formAction] = useFormState(getPricePrediction, initialState);

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="AI Price Prediction" />
      <main className="flex-1 p-4 md:p-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <form action={formAction}>
              <CardHeader>
                <CardTitle>Prediction Input</CardTitle>
                <CardDescription>
                  Provide data for the AI to analyze and predict the price.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="ticker">Cryptocurrency</Label>
                  <Select name="ticker" required>
                    <SelectTrigger id="ticker">
                      <SelectValue placeholder="Select a cryptocurrency" />
                    </SelectTrigger>
                    <SelectContent>
                      {cryptocurrencies.map((crypto) => (
                        <SelectItem key={crypto.id} value={crypto.symbol}>
                          <div className="flex items-center gap-2">
                            <crypto.icon className="w-5 h-5" />
                            <span>{crypto.name} ({crypto.symbol})</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="market-news">Market News</Label>
                  <Textarea
                    id="market-news"
                    name="marketNews"
                    placeholder="Enter recent market news, e.g., 'Major partnership announced with a tech giant...'"
                    rows={5}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="technical-analysis">Technical Analysis</Label>
                  <Textarea
                    id="technical-analysis"
                    name="technicalAnalysis"
                    placeholder="Enter technical analysis data, e.g., 'RSI is at 70, indicating overbought conditions. MACD just had a bearish crossover...'"
                    rows={5}
                    required
                  />
                </div>
              </CardContent>
              <CardFooter>
                <SubmitButton />
              </CardFooter>
            </form>
          </Card>
          
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle>Prediction Result</CardTitle>
              <CardDescription>
                The AI's prediction will appear here.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center">
              {state.prediction ? (
                <div className="w-full space-y-6">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Predicted Price</p>
                    <p className="text-4xl font-bold text-primary">
                        ${state.prediction.predictedPrice.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </p>
                  </div>

                  <div className="space-y-2">
                     <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Confidence Level</span>
                        <span className="font-medium text-foreground">{(state.prediction.confidence * 100).toFixed(0)}%</span>
                     </div>
                     <Progress value={state.prediction.confidence * 100} className="h-2 [&>div]:bg-primary" />
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-primary" />
                        Rationale
                    </h4>
                    <p className="text-sm text-muted-foreground bg-secondary/50 p-4 rounded-lg border">
                        {state.prediction.rationale}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center text-muted-foreground w-full">
                    <Bot className="mx-auto h-12 w-12" />
                    <p className="mt-2">Waiting for prediction input...</p>
                    {state.error && (
                      <Alert variant="destructive" className="mt-4 text-left">
                        <Terminal className="h-4 w-4" />
                        <AlertTitle>Prediction Error</AlertTitle>
                        <AlertDescription>
                          {state.error}
                        </AlertDescription>
                      </Alert>
                    )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}