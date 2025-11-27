'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Type, Copy } from 'lucide-react';

export function CaseConverterTool() {
    const [text, setText] = useState('');

    const convertCase = (type: string) => {
        let result = '';
        switch (type) {
            case 'upper':
                result = text.toUpperCase();
                break;
            case 'lower':
                result = text.toLowerCase();
                break;
            case 'title':
                result = text.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
                break;
            case 'sentence':
                result = text.toLowerCase().replace(/(^\w|\.\s+\w)/gm, c => c.toUpperCase());
                break;
            case 'camel':
                result = text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
                break;
            case 'snake':
                result = text.toLowerCase().replace(/\s+/g, '_');
                break;
            case 'kebab':
                result = text.toLowerCase().replace(/\s+/g, '-');
                break;
        }
        setText(result);
    };

    const copyText = () => {
        navigator.clipboard.writeText(text);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Type className="w-5 h-5" />
                        Text Input
                    </CardTitle>
                    <CardDescription>Type or paste text to convert</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Enter text here..."
                        className="min-h-[200px]"
                    />

                    <div className="flex flex-wrap gap-2">
                        <Button onClick={() => convertCase('upper')} variant="outline">UPPERCASE</Button>
                        <Button onClick={() => convertCase('lower')} variant="outline">lowercase</Button>
                        <Button onClick={() => convertCase('title')} variant="outline">Title Case</Button>
                        <Button onClick={() => convertCase('sentence')} variant="outline">Sentence case</Button>
                        <Button onClick={() => convertCase('camel')} variant="outline">camelCase</Button>
                        <Button onClick={() => convertCase('snake')} variant="outline">snake_case</Button>
                        <Button onClick={() => convertCase('kebab')} variant="outline">kebab-case</Button>
                    </div>

                    <Button onClick={copyText} className="w-full" disabled={!text}>
                        <Copy className="w-4 h-4 mr-2" />
                        Copy Text
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
