'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Copy, FileText } from 'lucide-react';

export function WordCounterTool() {
    const [text, setText] = useState('');

    const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
    const charCount = text.length;
    const charCountNoSpaces = text.replace(/\s/g, '').length;
    const sentenceCount = text.trim() ? text.split(/[.!?]+/).filter(s => s.trim()).length : 0;
    const lineCount = text ? text.split('\n').length : 0;
    const readingTime = Math.ceil(wordCount / 200); // Average reading speed: 200 words/minute

    const copyText = () => {
        navigator.clipboard.writeText(text);
    };

    const clearText = () => {
        setText('');
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        Text Input
                    </CardTitle>
                    <CardDescription>
                        Type or paste your text below to see live statistics
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Textarea
                        placeholder="Start typing or paste your text here..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="min-h-[300px] resize-y font-mono"
                    />
                    <div className="flex gap-2">
                        <Button onClick={copyText} variant="outline" disabled={!text}>
                            <Copy className="w-4 h-4 mr-2" />
                            Copy Text
                        </Button>
                        <Button onClick={clearText} variant="outline" disabled={!text}>
                            Clear
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <Card>
                    <CardContent className="pt-6">
                        <div className="text-3xl font-bold text-primary">{wordCount}</div>
                        <p className="text-sm text-muted-foreground">Words</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <div className="text-3xl font-bold text-primary">{charCount}</div>
                        <p className="text-sm text-muted-foreground">Characters</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <div className="text-3xl font-bold text-primary">{charCountNoSpaces}</div>
                        <p className="text-sm text-muted-foreground">Characters (no spaces)</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <div className="text-3xl font-bold text-primary">{sentenceCount}</div>
                        <p className="text-sm text-muted-foreground">Sentences</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <div className="text-3xl font-bold text-primary">{lineCount}</div>
                        <p className="text-sm text-muted-foreground">Lines</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <div className="text-3xl font-bold text-primary">{readingTime}</div>
                        <p className="text-sm text-muted-foreground">Min. to read</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
