'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Sparkles, RefreshCw, Share2, Heart, Copy } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_QUOTE_GENERATOR = {
  title: 'Generate Your Perfect Quote',
  subtitle: "Tell us what you need inspiration for, and we'll find the perfect words",
  inputLabel: 'What do you need inspiration for today?',
  inputPlaceholder: 'e.g., starting a new project, overcoming challenges, finding motivation...',
  categoryOptions: [
    'Motivation',
    'Success',
    'Happiness',
    'Wisdom',
    'Love',
    'Courage',
    'Growth',
    'Peace',
  ],
  generateButton: 'Generate Quote',
  newQuoteButton: 'Get Another Quote',
  shareButton: 'Share Quote',
  saveButton: 'Save to Favorites',
  sampleQuotes: [
    {
      text: 'The only way to do great work is to love what you do.',
      author: 'Steve Jobs',
      category: 'Success',
    },
    {
      text: "Life is what happens to you while you're busy making other plans.",
      author: 'John Lennon',
      category: 'Wisdom',
    },
    {
      text: 'The future belongs to those who believe in the beauty of their dreams.',
      author: 'Eleanor Roosevelt',
      category: 'Motivation',
    },
  ],
  loadingText: 'Finding the perfect quote for you...',
  errorMessage: "Oops! Let's try generating another quote.",
} as const;

type QuoteGeneratorProps = Partial<typeof DEFAULT_QUOTE_GENERATOR>;

export default function Quotegenerator(props: QuoteGeneratorProps) {
  const config = { ...DEFAULT_QUOTE_GENERATOR, ...props };
  const [inputValue, setInputValue] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [currentQuote, setCurrentQuote] = useState(config.sampleQuotes[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showCopied, setShowCopied] = useState(false);

  const handleGenerate = async () => {
    if (!inputValue.trim() && !selectedCategory) return;

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const randomQuote =
        config.sampleQuotes[Math.floor(Math.random() * config.sampleQuotes.length)];
      setCurrentQuote(randomQuote);
      setIsLoading(false);
    }, 1500);
  };

  const handleNewQuote = () => {
    const randomQuote = config.sampleQuotes[Math.floor(Math.random() * config.sampleQuotes.length)];
    setCurrentQuote(randomQuote);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleShare = async () => {
    const quoteText = `"${currentQuote.text}" - ${currentQuote.author}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Inspirational Quote',
          text: quoteText,
        });
      } catch (err) {
        // Fallback to clipboard
        handleCopy();
      }
    } else {
      handleCopy();
    }
  };

  const handleCopy = async () => {
    const quoteText = `"${currentQuote.text}" - ${currentQuote.author}`;
    try {
      await navigator.clipboard.writeText(quoteText);
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy quote');
    }
  };

  return (
    <section id="quote-generator" className="bg-background text-foreground py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="h-8 w-8 text-primary" />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              <span data-editable="title">{config.title}</span>
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Input Section */}
        <Card className="bg-card text-card-foreground mb-8">
          <CardContent className="p-6 sm:p-8">
            <div className="space-y-6">
              <div>
                <Label htmlFor="inspiration-input" className="text-base font-medium mb-3 block">
                  <span data-editable="inputLabel">{config.inputLabel}</span>
                </Label>
                <Input
                  id="inspiration-input"
                  value={inputValue}
                  onChange={e => setInputValue(e.target.value)}
                  placeholder={config.inputPlaceholder}
                  className="text-base h-12"
                />
              </div>

              <div>
                <Label className="text-base font-medium mb-3 block">Or choose a category:</Label>
                <div className="flex flex-wrap gap-2">
                  {config.categoryOptions.map((category, idx) => (
                    <Badge
                      key={idx}
                      variant={selectedCategory === category ? 'default' : 'secondary'}
                      className="cursor-pointer px-4 py-2 text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                      onClick={() =>
                        setSelectedCategory(selectedCategory === category ? '' : category)
                      }
                    >
                      <span data-editable={`categoryOptions[${idx}]`}>{category}</span>
                    </Badge>
                  ))}
                </div>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={isLoading || (!inputValue.trim() && !selectedCategory)}
                className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    <span data-editable="loadingText">{config.loadingText}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    <span data-editable="generateButton">{config.generateButton}</span>
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quote Display */}
        <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
          <CardContent className="p-8 sm:p-12 text-center">
            <blockquote className="text-xl sm:text-2xl lg:text-3xl font-medium leading-relaxed mb-6 text-foreground">
              "{currentQuote.text}"
            </blockquote>
            <cite className="text-lg text-muted-foreground font-medium">
              — {currentQuote.author}
            </cite>
            <div className="mt-4">
              <Badge variant="outline" className="text-sm">
                {currentQuote.category}
              </Badge>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
              <Button
                onClick={handleNewQuote}
                variant="outline"
                className="bg-background text-foreground hover:bg-accent hover:text-accent-foreground"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                <span data-editable="newQuoteButton">{config.newQuoteButton}</span>
              </Button>

              <Button
                onClick={handleShare}
                variant="outline"
                className="bg-background text-foreground hover:bg-accent hover:text-accent-foreground relative"
              >
                {showCopied ? (
                  <>
                    <Copy className="mr-2 h-4 w-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Share2 className="mr-2 h-4 w-4" />
                    <span data-editable="shareButton">{config.shareButton}</span>
                  </>
                )}
              </Button>

              <Button
                onClick={handleSave}
                variant="outline"
                className={`bg-background hover:bg-accent hover:text-accent-foreground ${
                  isSaved ? 'text-destructive border-destructive' : 'text-foreground'
                }`}
              >
                <Heart className={`mr-2 h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                <span data-editable="saveButton">{config.saveButton}</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
