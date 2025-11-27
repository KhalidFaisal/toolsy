'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Calculator, Copy } from 'lucide-react';

interface CalculatorToolProps {
    config: {
        type: string;
        fields: { name: string; label: string; type?: string; placeholder?: string }[];
        calculate: string; // Function name
    };
}

export function CalculatorTool({ config }: CalculatorToolProps) {
    const [inputs, setInputs] = useState<Record<string, string>>({});
    const [result, setResult] = useState<string>('');

    const handleCalculate = () => {
        try {
            const values: Record<string, number> = {};
            for (const field of config.fields) {
                const val = parseFloat(inputs[field.name] || '0');
                if (isNaN(val)) {
                    setResult('Please enter valid numbers');
                    return;
                }
                values[field.name] = val;
            }

            let calculated = 0;
            switch (config.calculate) {
                case 'bmi':
                    calculated = values.weight / ((values.height / 100) ** 2);
                    setResult(`${calculated.toFixed(2)} kg/m²`);
                    break;
                case 'percentage':
                    calculated = (values.value / values.total) * 100;
                    setResult(`${calculated.toFixed(2)}%`);
                    break;
                case 'tip':
                    calculated = values.amount * (values.percentage / 100);
                    setResult(`$${calculated.toFixed(2)} (Total: $${(values.amount + calculated).toFixed(2)})`);
                    break;
                case 'discount':
                    calculated = values.price * (1 - values.discount / 100);
                    setResult(`$${calculated.toFixed(2)} (Saved: $${(values.price - calculated).toFixed(2)})`);
                    break;
                case 'vat':
                    calculated = values.amount * (1 + values.rate / 100);
                    setResult(`$${calculated.toFixed(2)} (VAT: $${(calculated - values.amount).toFixed(2)})`);
                    break;
                case 'loan':
                    const r = values.rate / 100 / 12;
                    const n = values.months;
                    calculated = values.principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
                    setResult(`$${calculated.toFixed(2)}/month (Total: $${(calculated * n).toFixed(2)})`);
                    break;
                case 'compound':
                    calculated = values.principal * Math.pow(1 + values.rate / 100, values.years);
                    setResult(`$${calculated.toFixed(2)} (Interest: $${(calculated - values.principal).toFixed(2)})`);
                    break;
                case 'age':
                    const today = new Date();
                    const birth = new Date(inputs.birthdate || '');
                    let age = today.getFullYear() - birth.getFullYear();
                    const m = today.getMonth() - birth.getMonth();
                    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
                    setResult(`${age} years old`);
                    break;
                case 'grade':
                    calculated = (values.obtained / values.total) * 100;
                    setResult(`${calculated.toFixed(2)}% - Grade: ${calculated >= 90 ? 'A' : calculated >= 80 ? 'B' : calculated >= 70 ? 'C' : calculated >= 60 ? 'D' : 'F'}`);
                    break;
                case 'speed':
                    calculated = values.distance / values.time;
                    setResult(`${calculated.toFixed(2)} ${inputs.unit || 'km/h'}`);
                    break;
                default:
                    setResult('Calculation not implemented');
            }
        } catch (e) {
            setResult('Error in calculation');
        }
    };

    const copyResult = () => {
        navigator.clipboard.writeText(result);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Calculator className="w-5 h-5" />
                        {config.type}
                    </CardTitle>
                    <CardDescription>Enter values to calculate</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid gap-4">
                        {config.fields.map((field) => (
                            <div key={field.name} className="space-y-2">
                                <label className="text-sm font-medium">{field.label}</label>
                                <Input
                                    type={field.type || 'number'}
                                    value={inputs[field.name] || ''}
                                    onChange={(e) => setInputs({ ...inputs, [field.name]: e.target.value })}
                                    placeholder={field.placeholder || '0'}
                                />
                            </div>
                        ))}
                    </div>

                    <Button onClick={handleCalculate} className="w-full">
                        Calculate
                    </Button>

                    {result && (
                        <div className="p-4 rounded-md bg-primary/10 text-primary font-medium flex items-center justify-between">
                            <span>{result}</span>
                            <Button onClick={copyResult} variant="ghost" size="icon">
                                <Copy className="w-4 h-4" />
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
