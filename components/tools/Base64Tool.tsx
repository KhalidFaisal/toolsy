'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Copy, Code2, AlertCircle } from 'lucide-react';

export function Base64Tool() {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');
    const [error, setError] = useState('');
    const [mode, setMode] = useState<'encode' | 'decode'>('encode');

    const handleEncode = () => {
        try {
            setError('');
            const encoded = btoa(input);
            setOutput(encoded);
        } catch (err) {
            setError('Failed to encode. Make sure your text contains only valid characters.');
            setOutput('');
        }
    };

    const handleDecode = () => {
        try {
            setError('');
            const decoded = atob(input);
            setOutput(decoded);
        } catch (err) {
            setError('Failed to decode. Make sure your input is valid Base64.');
            setOutput('');
        }
    };

    const copyOutput = () => {
        navigator.clipboard.writeText(output);
    };

    const handleModeChange = (newMode: string) => {
        setMode(newMode as 'encode' | 'decode');
        setInput('');
        setOutput('');
        setError('');
    };

    return (
        <div className="space-y-6">
            <Tabs value={mode} onValueChange={handleModeChange}>
                <TabsList className="grid w-full max-w-md grid-cols-2">
                    <TabsTrigger value="encode">Encode</TabsTrigger>
                    <TabsTrigger value="decode">Decode</TabsTrigger>
                </TabsList>

                <TabsContent value="encode" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Code2 className="w-5 h-5" />
                                Text to Encode
                            </CardTitle>
                            <CardDescription>
                                Enter plain text to convert to Base64 format
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Textarea
                                placeholder="Enter text to encode..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                className="min-h-[200px] font-mono"
                            />
                            <Button onClick={handleEncode} disabled={!input}>
                                Encode to Base64
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="decode" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Code2 className="w-5 h-5" />
                                Base64 to Decode
                            </CardTitle>
                            <CardDescription>
                                Enter Base64 encoded text to convert back to plain text
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Textarea
                                placeholder="Enter Base64 to decode..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                className="min-h-[200px] font-mono"
                            />
                            <Button onClick={handleDecode} disabled={!input}>
                                Decode from Base64
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            {error && (
                <Card className="border-destructive">
                    <CardContent className="pt-6">
                        <div className="flex items-start gap-2 text-destructive">
                            <AlertCircle className="w-5 h-5 mt-0.5" />
                            <p>{error}</p>
                        </div>
                    </CardContent>
                </Card>
            )}

            {output && (
                <Card>
                    <CardHeader>
                        <CardTitle>Output</CardTitle>
                        <CardDescription>
                            {mode === 'encode' ? 'Base64 encoded result' : 'Decoded text'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Textarea
                            value={output}
                            readOnly
                            className="min-h-[200px] font-mono bg-muted"
                        />
                        <Button onClick={copyOutput} variant="outline">
                            <Copy className="w-4 h-4 mr-2" />
                            Copy Output
                        </Button>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
