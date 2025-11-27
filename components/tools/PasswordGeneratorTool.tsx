'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { ShieldCheck, Copy, RefreshCw } from 'lucide-react';

export function PasswordGeneratorTool() {
    const [password, setPassword] = useState('');
    const [length, setLength] = useState([16]);
    const [options, setOptions] = useState({
        uppercase: true,
        lowercase: true,
        numbers: true,
        symbols: true,
    });

    const generatePassword = () => {
        const chars = {
            uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            lowercase: 'abcdefghijklmnopqrstuvwxyz',
            numbers: '0123456789',
            symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
        };

        let charset = '';
        if (options.uppercase) charset += chars.uppercase;
        if (options.lowercase) charset += chars.lowercase;
        if (options.numbers) charset += chars.numbers;
        if (options.symbols) charset += chars.symbols;

        if (!charset) return;

        let newPassword = '';
        const array = new Uint32Array(length[0]);
        crypto.getRandomValues(array);

        for (let i = 0; i < length[0]; i++) {
            newPassword += charset[array[i] % charset.length];
        }

        setPassword(newPassword);
    };

    const copyPassword = () => {
        navigator.clipboard.writeText(password);
    };

    const toggleOption = (key: keyof typeof options) => {
        setOptions(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5" />
                        Password Options
                    </CardTitle>
                    <CardDescription>Customize your secure password</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-4">
                        <div className="flex justify-between">
                            <label className="text-sm font-medium">Length: {length[0]}</label>
                        </div>
                        <Slider
                            value={length}
                            onValueChange={setLength}
                            min={8}
                            max={64}
                            step={1}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {Object.entries(options).map(([key, value]) => (
                            <Button
                                key={key}
                                variant={value ? "default" : "outline"}
                                onClick={() => toggleOption(key as keyof typeof options)}
                                className="capitalize"
                            >
                                {key}
                            </Button>
                        ))}
                    </div>

                    <Button onClick={generatePassword} className="w-full" size="lg">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Generate Password
                    </Button>
                </CardContent>
            </Card>

            {password && (
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex gap-2">
                            <Input
                                value={password}
                                readOnly
                                className="font-mono text-lg text-center"
                            />
                            <Button onClick={copyPassword} size="icon">
                                <Copy className="w-4 h-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
