'use client';

import { useState } from 'react';
import { getRecommendations } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wand2, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { Badge } from './ui/badge';

interface RecommendationEngineProps {
  animeTitle: string;
}

export default function RecommendationEngine({ animeTitle }: RecommendationEngineProps) {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGetRecommendations = async () => {
    setLoading(true);
    setRecommendations([]);
    const result = await getRecommendations(animeTitle);
    setLoading(false);

    if (result.error) {
      toast({
        title: 'Error',
        description: result.error,
        variant: 'destructive',
      });
    } else if (result.recommendations) {
      setRecommendations(result.recommendations);
    }
  };

  return (
    <Card className="bg-card/50 border-secondary">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Wand2 className="text-accent" />
          AI Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">
          Enjoyed &quot;{animeTitle}&quot;? Get AI-powered recommendations for what to watch next.
        </p>
        <Button onClick={handleGetRecommendations} disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            'Suggest Similar Anime'
          )}
        </Button>

        {recommendations.length > 0 && (
          <div className="mt-6">
            <h3 className="font-semibold mb-2">Here are some suggestions:</h3>
            <div className="flex flex-wrap gap-2">
              {recommendations.map((rec, index) => (
                <Link href={`/search?q=${encodeURIComponent(rec)}`} key={index}>
                    <Badge variant="outline" className="text-lg py-1 px-3 border-accent text-accent-foreground bg-accent/20 hover:bg-accent/40 transition-colors">
                        {rec}
                    </Badge>
                </Link>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
