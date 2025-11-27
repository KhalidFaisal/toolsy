'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Braces, Copy, Trash2, Minimize, Maximize } from 'lucide-react';

export function JsonFormatterTool() {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');
    const [error, setError] = useState('');

    const formatJson = () => {
        try {
            setError('');
            if (!input.trim()) return;
            const parsed = JSON.parse(input);
            setOutput(JSON.stringify(parsed, null, 2));
        } catch (err) {
            setError('Invalid JSON: ' + (err as Error).message);
            setOutput('');
        }
    };

    const minifyJson = () => {
        try {
            setError('');
            if (!input.trim()) return;
            const parsed = JSON.parse(input);
            setOutput(JSON.stringify(parsed));
        } catch (err) {
            setError('Invalid JSON: ' + (err as Error).message);
            setOutput('');
        }
    };

    const copyOutput = () => {
        navigator.clipboard.writeText(output);
    };

    const clearAll = () => {
        setInput('');
        setOutput('');
        setError('');
    };

    return (
        <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
                <Card className="h-full flex flex-col">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Braces className="w-5 h-5" />
                            Input JSON
                        </CardTitle>
                        <CardDescription>Paste your raw JSON here</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col gap-4">
                        <Textarea
                            placeholder='{"key": "value"}'
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="flex-1 min-h-[300px] font-mono text-sm"
                        />
                        <div className="flex gap-2">
                            <Button onClick={formatJson} className="flex-1">
                                <Maximize className="w-4 h-4 mr-2" />
                                Format
                            </Button>
                            <Button onClick={minifyJson} variant="secondary" className="flex-1">
                                <Minimize className="w-4 h-4 mr-2" />
                                Minify
                            </Button>
                            <Button onClick={clearAll} variant="destructive" size="icon">
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <Card className="h-full flex flex-col">
                    <CardHeader>
                        <CardTitle>Output</CardTitle>
                        <CardDescription>Formatted or minified result</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col gap-4">
                        {error ? (
                            <div className="p-4 rounded-md bg-destructive/10 text-destructive text-sm font-mono break-all">
                                {error}
                            </div>
                        ) : (
                            <Textarea
                                readOnly
                                value={output}
                                className="flex-1 min-h-[300px] font-mono text-sm bg-muted"
                                placeholder="Result will appear here..."
                            />
                        )}
                        <Button onClick={copyOutput} disabled={!output} variant="outline" className="w-full">
                            <Copy className="w-4 h-4 mr-2" />
                            Copy Result
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
