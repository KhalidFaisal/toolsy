'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowRightLeft, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface UnitConverterProps {
    config: {
        units: Record<string, number>; // Unit name -> factor relative to baseline
        baseline: string;
        type: string;
    };
}

export function UnitConverterTool({ config }: UnitConverterProps) {
    const [amount, setAmount] = useState<string>('1');
    const [fromUnit, setFromUnit] = useState<string>(config.baseline);
    const [toUnit, setToUnit] = useState<string>(Object.keys(config.units).find(u => u !== config.baseline) || config.baseline);
    const [result, setResult] = useState<string>('');

    useEffect(() => {
        const val = parseFloat(amount);
        if (isNaN(val)) {
            setResult('');
            return;
        }

        // Convert to baseline then to target
        const baselineVal = val * config.units[fromUnit];
        const targetVal = baselineVal / config.units[toUnit];

        // Format output
        setResult(targetVal.toLocaleString(undefined, { maximumFractionDigits: 6 }));
    }, [amount, fromUnit, toUnit, config]);

    const swapUnits = () => {
        setFromUnit(toUnit);
        setToUnit(fromUnit);
    };

    const copyResult = () => {
        navigator.clipboard.writeText(result);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ArrowRightLeft className="w-5 h-5" />
                        Convert {config.type}
                    </CardTitle>
                    <CardDescription>Real-time conversion</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-[1fr,auto,1fr] gap-4 items-end">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">From</label>
                            <Input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="0"
                            />
                            <Select value={fromUnit} onValueChange={setFromUnit}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {Object.keys(config.units).map((unit) => (
                                        <SelectItem key={unit} value={unit} className="capitalize">
                                            {unit.replace(/-/g, ' ')}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="flex justify-center pb-2">
                            <Button variant="ghost" size="icon" onClick={swapUnits}>
                                <ArrowRightLeft className="w-4 h-4" />
                            </Button>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">To</label>
                            <div className="h-10 px-3 py-2 rounded-md border bg-muted flex items-center">
                                {result || '-'}
                            </div>
                            <Select value={toUnit} onValueChange={setToUnit}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {Object.keys(config.units).map((unit) => (
                                        <SelectItem key={unit} value={unit} className="capitalize">
                                            {unit.replace(/-/g, ' ')}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <Button onClick={copyResult} disabled={!result} variant="outline" className="w-full">
                        <Copy className="w-4 h-4 mr-2" />
                        Copy Result
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
