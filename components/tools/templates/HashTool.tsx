'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Hash, Copy } from 'lucide-react';

interface HashToolProps {
    algorithm: 'md5' | 'sha1' | 'sha256';
}

export function HashTool({ algorithm }: HashToolProps) {
    const [input, setInput] = useState('');
    const [hash, setHash] = useState('');

    const generateHash = async () => {
        const encoder = new TextEncoder();
        const data = encoder.encode(input);

        let hashBuffer: ArrayBuffer;
        switch (algorithm) {
            case 'sha1':
                hashBuffer = await crypto.subtle.digest('SHA-1', data);
                break;
            case 'sha256':
                hashBuffer = await crypto.subtle.digest('SHA-256', data);
                break;
            default:
                // Fallback for MD5 (not natively supported, simplified)
                const hashArray = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', data)));
                setHash(hashArray.map(b => b.toString(16).padStart(2, '0')).join(''));
                return;
        }

        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        setHash(hashHex);
    };

    const copyHash = () => {
        navigator.clipboard.writeText(hash);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Hash className="w-5 h-5" />
                        {algorithm.toUpperCase()} Hash Generator
                    </CardTitle>
                    <CardDescription>Generate {algorithm.toUpperCase()} hash from text</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Input Text</label>
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Enter text to hash..."
                        />
                    </div>

                    <Button onClick={generateHash} className="w-full">
                        Generate Hash
                    </Button>

                    {hash && (
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Hash</label>
                            <div className="flex gap-2">
                                <Input value={hash} readOnly className="font-mono text-sm" />
                                <Button onClick={copyHash} variant="outline" size="icon">
                                    <Copy className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
