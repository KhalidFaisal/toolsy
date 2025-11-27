'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Wand2, Copy } from 'lucide-react';

interface TextTransformerToolProps {
    transformName: string;
    label: string;
}

export function TextTransformerTool({ transformName, label }: TextTransformerToolProps) {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');

    const transformations: Record<string, (text: string) => string> = {
        'reverse': (t) => t.split('').reverse().join(''),
        'upside-down': (t) => {
            const map: Record<string, string> = { a: 'ɐ', b: 'q', c: 'ɔ', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ', k: 'ʞ', m: 'ɯ', n: 'u', p: 'd', q: 'b', r: 'ɹ', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', y: 'ʎ' };
            return t.split('').map(c => map[c.toLowerCase()] || c).reverse().join('');
        },
        'morse': (t) => {
            const map: Record<string, string> = { 'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.', 'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..', 'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.', 'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-', 'Y': '-.--', 'Z': '--..', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.', '0': '-----', ' ': '/' };
            return t.toUpperCase().split('').map(c => map[c] || c).join(' ');
        },
        'binary': (t) => t.split('').map(c => c.charCodeAt(0).toString(2).padStart(8, '0')).join(' '),
        'hex': (t) => t.split('').map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join(' '),
        'ascii': (t) => t.split('').map(c => c.charCodeAt(0).toString()).join(' '),
        'slugify': (t) => t.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, ''),
        'snake': (t) => t.toLowerCase().replace(/\s+/g, '_'),
        'kebab': (t) => t.toLowerCase().replace(/\s+/g, '-'),
        'camel': (t) => t.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase()),
        'pascal': (t) => t.replace(/(\w)(\w*)/g, (g0, g1, g2) => g1.toUpperCase() + g2.toLowerCase()).replace(/[^\w]/g, ''),
        'title': (t) => t.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()),
        'constant': (t) => t.toUpperCase().replace(/\s+/g, '_'),
        'dot': (t) => t.toLowerCase().replace(/\s+/g, '.'),
        'path': (t) => t.toLowerCase().replace(/\s+/g, '/'),
        'sentence': (t) => t.toLowerCase().replace(/(^\w|\.\s+\w)/gm, c => c.toUpperCase()),
        'rot13': (t) => t.replace(/[a-zA-Z]/g, (c) => {
            const code = c.charCodeAt(0);
            const base = code >= 97 ? 97 : 65;
            return String.fromCharCode(((code - base + 13) % 26) + base);
        }),
        'remove-spaces': (t) => t.replace(/\s/g, ''),
        'remove-lines': (t) => t.replace(/[\r\n]+/g, ' '),
        'zalgo': (t) => {
            const chars = ['\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311'];
            return t.split('').map(c => c + chars[Math.floor(Math.random() * chars.length)]).join('');
        }
    };

    const handleTransform = () => {
        const transformFn = transformations[transformName];
        if (transformFn) {
            setOutput(transformFn(input));
        }
    };

    const copyOutput = () => {
        navigator.clipboard.writeText(output);
    };

    return (
        <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
                <Card className="h-full flex flex-col">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Wand2 className="w-5 h-5" />
                            {label}
                        </CardTitle>
                        <CardDescription>Input</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col gap-4">
                        <Textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Enter text here..."
                            className="flex-1 min-h-[200px]"
                        />
                        <Button onClick={handleTransform} className="w-full">
                            Transform Text
                        </Button>
                    </CardContent>
                </Card>

                <Card className="h-full flex flex-col">
                    <CardHeader>
                        <CardTitle>Result</CardTitle>
                        <CardDescription>Output</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col gap-4">
                        <Textarea
                            value={output}
                            readOnly
                            className="flex-1 min-h-[200px] bg-muted"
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
