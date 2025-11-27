'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Code, Copy, Minimize, Maximize } from 'lucide-react';

interface FormatterToolProps {
    type: 'html' | 'css' | 'javascript' | 'sql' | 'xml' | 'json' | 'markdown' | 'yaml' | 'regex' | 'diff';
}

export function FormatterTool({ type }: FormatterToolProps) {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');

    const formatCode = (code: string, indent: number = 2): string => {
        if (type === 'json') {
            try {
                return JSON.stringify(JSON.parse(code), null, indent);
            } catch {
                return 'Invalid JSON';
            }
        }
        return code;
    };

    const minifyCode = (code: string): string => {
        return code.replace(/\s+/g, ' ').trim();
    };

    const handleFormat = () => {
        setOutput(formatCode(input));
    };

    const handleMinify = () => {
        setOutput(minifyCode(input));
    };

    const copyOutput = () => {
        navigator.clipboard.writeText(output);
    };

    return (
        <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Code className="w-5 h-5" />
                            Input
                        </CardTitle>
                        <CardDescription>Paste your {type.toUpperCase()} code</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="min-h-[300px] font-mono text-sm"
                            placeholder={`Enter ${type.toUpperCase()} code...`}
                        />
                        <div className="flex gap-2">
                            <Button onClick={handleFormat} className="flex-1">
                                <Maximize className="w-4 h-4 mr-2" />
                                Format
                            </Button>
                            <Button onClick={handleMinify} variant="secondary" className="flex-1">
                                <Minimize className="w-4 h-4 mr-2" />
                                Minify
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Output</CardTitle>
                        <CardDescription>Formatted result</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Textarea
                            value={output}
                            readOnly
                            className="min-h-[300px] font-mono text-sm bg-muted"
                        />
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
