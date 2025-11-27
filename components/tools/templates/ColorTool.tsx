'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Palette, Copy } from 'lucide-react';

interface ColorToolProps {
    mode: 'converter' | 'picker';
}

export function ColorTool({ mode }: ColorToolProps) {
    const [color, setColor] = useState('#3b82f6');
    const [rgb, setRgb] = useState('59, 130, 246');
    const [hsl, setHsl] = useState('217, 91%, 60%');

    const hexToRgb = (hex: string) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '';
    };

    const rgbToHex = (r: number, g: number, b: number) => {
        return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
    };

    const rgbToHsl = (r: number, g: number, b: number) => {
        r /= 255; g /= 255; b /= 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h = 0, s = 0, l = (max + min) / 2;

        if (max !== min) {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                case g: h = ((b - r) / d + 2) / 6; break;
                case b: h = ((r - g) / d + 4) / 6; break;
            }
        }
        return `${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%`;
    };

    const updateColor = (newColor: string) => {
        setColor(newColor);
        const rgbVal = hexToRgb(newColor);
        if (rgbVal) {
            setRgb(rgbVal);
            const [r, g, b] = rgbVal.split(', ').map(Number);
            setHsl(rgbToHsl(r, g, b));
        }
    };

    const copyValue = (value: string) => {
        navigator.clipboard.writeText(value);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Palette className="w-5 h-5" />
                        {mode === 'picker' ? 'Color Picker' : 'Color Converter'}
                    </CardTitle>
                    <CardDescription>
                        {mode === 'picker' ? 'Pick and preview colors' : 'Convert between color formats'}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center gap-4">
                        <input
                            type="color"
                            value={color}
                            onChange={(e) => updateColor(e.target.value)}
                            className="w-20 h-20 rounded-md cursor-pointer border-2"
                        />
                        <div className="flex-1 space-y-3">
                            <div className="flex gap-2">
                                <Input value={color} readOnly className="font-mono" />
                                <Button onClick={() => copyValue(color)} variant="outline" size="icon">
                                    <Copy className="w-4 h-4" />
                                </Button>
                            </div>
                            <div className="flex gap-2">
                                <Input value={`rgb(${rgb})`} readOnly className="font-mono" />
                                <Button onClick={() => copyValue(`rgb(${rgb})`)} variant="outline" size="icon">
                                    <Copy className="w-4 h-4" />
                                </Button>
                            </div>
                            <div className="flex gap-2">
                                <Input value={`hsl(${hsl})`} readOnly className="font-mono" />
                                <Button onClick={() => copyValue(`hsl(${hsl})`)} variant="outline" size="icon">
                                    <Copy className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </div>

                    {mode === 'picker' && (
                        <div
                            className="h-32 rounded-md border-2"
                            style={{ backgroundColor: color }}
                        />
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
