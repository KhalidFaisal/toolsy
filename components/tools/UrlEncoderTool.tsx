'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Link as LinkIcon, Copy, ArrowRightLeft } from 'lucide-react';

export function UrlEncoderTool() {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');
    const [mode, setMode] = useState<'encode' | 'decode'>('encode');

    const process = () => {
        try {
            if (mode === 'encode') {
                setOutput(encodeURIComponent(input));
            } else {
                setOutput(decodeURIComponent(input));
            }
        } catch (e) {
            setOutput('Error: Invalid input');
        }
    };

    const toggleMode = () => {
        setMode(mode === 'encode' ? 'decode' : 'encode');
        setInput(output);
        setOutput(input);
    };

    const copyOutput = () => {
        navigator.clipboard.writeText(output);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-center">
                <Button onClick={toggleMode} variant="outline" className="gap-2">
                    <ArrowRightLeft className="w-4 h-4" />
                    Switch to {mode === 'encode' ? 'Decode' : 'Encode'} Mode
                </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <LinkIcon className="w-5 h-5" />
                            Input
                        </CardTitle>
                        <CardDescription>
                            {mode === 'encode' ? 'Enter text to encode' : 'Enter URL to decode'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="min-h-[200px]"
                            placeholder="Type here..."
                        />
                        <Button onClick={process} className="w-full">
                            {mode === 'encode' ? 'Encode' : 'Decode'}
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Output</CardTitle>
                        <CardDescription>Result</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Textarea
                            value={output}
                            readOnly
                            className="min-h-[200px] bg-muted"
                        />
                        <Button onClick={copyOutput} variant="outline" className="w-full" disabled={!output}>
                            <Copy className="w-4 h-4 mr-2" />
                            Copy Result
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
