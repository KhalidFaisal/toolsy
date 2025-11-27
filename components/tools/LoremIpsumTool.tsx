'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { AlignLeft, Copy, RefreshCw } from 'lucide-react';

export function LoremIpsumTool() {
    const [text, setText] = useState('');
    const [count, setCount] = useState([3]);
    const [type, setType] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');

    const generateLorem = () => {
        const words = [
            "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
            "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
            "magna", "aliqua", "ut", "enim", "ad", "minim", "veniam", "quis", "nostrud",
            "exercitation", "ullamco", "laboris", "nisi", "ut", "aliquip", "ex", "ea",
            "commodo", "consequat", "duis", "aute", "irure", "dolor", "in", "reprehenderit",
            "in", "voluptate", "velit", "esse", "cillum", "dolore", "eu", "fugiat", "nulla",
            "pariatur", "excepteur", "sint", "occaecat", "cupidatat", "non", "proident",
            "sunt", "in", "culpa", "qui", "officia", "deserunt", "mollit", "anim", "id",
            "est", "laborum"
        ];

        let result = '';
        const num = count[0];

        if (type === 'words') {
            result = Array.from({ length: num }, () => words[Math.floor(Math.random() * words.length)]).join(' ');
        } else if (type === 'sentences') {
            for (let i = 0; i < num; i++) {
                const len = Math.floor(Math.random() * 10) + 5;
                const sentence = Array.from({ length: len }, () => words[Math.floor(Math.random() * words.length)]).join(' ');
                result += sentence.charAt(0).toUpperCase() + sentence.slice(1) + '. ';
            }
        } else {
            for (let i = 0; i < num; i++) {
                let paragraph = '';
                for (let j = 0; j < 5; j++) {
                    const len = Math.floor(Math.random() * 10) + 5;
                    const sentence = Array.from({ length: len }, () => words[Math.floor(Math.random() * words.length)]).join(' ');
                    paragraph += sentence.charAt(0).toUpperCase() + sentence.slice(1) + '. ';
                }
                result += paragraph + '\n\n';
            }
        }

        setText(result.trim());
    };

    const copyText = () => {
        navigator.clipboard.writeText(text);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <AlignLeft className="w-5 h-5" />
                        Generator Options
                    </CardTitle>
                    <CardDescription>Generate placeholder text</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex gap-4">
                        <Button
                            variant={type === 'paragraphs' ? 'default' : 'outline'}
                            onClick={() => setType('paragraphs')}
                        >
                            Paragraphs
                        </Button>
                        <Button
                            variant={type === 'sentences' ? 'default' : 'outline'}
                            onClick={() => setType('sentences')}
                        >
                            Sentences
                        </Button>
                        <Button
                            variant={type === 'words' ? 'default' : 'outline'}
                            onClick={() => setType('words')}
                        >
                            Words
                        </Button>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between">
                            <label className="text-sm font-medium">Count: {count[0]}</label>
                        </div>
                        <Slider
                            value={count}
                            onValueChange={setCount}
                            min={1}
                            max={50}
                            step={1}
                        />
                    </div>

                    <Button onClick={generateLorem} className="w-full">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Generate
                    </Button>
                </CardContent>
            </Card>

            {text && (
                <Card>
                    <CardContent className="pt-6 space-y-4">
                        <Textarea
                            value={text}
                            readOnly
                            className="min-h-[300px]"
                        />
                        <Button onClick={copyText} variant="outline" className="w-full">
                            <Copy className="w-4 h-4 mr-2" />
                            Copy Text
                        </Button>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
