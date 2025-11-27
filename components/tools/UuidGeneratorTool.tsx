'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Fingerprint, Copy, RefreshCw } from 'lucide-react';

export function UuidGeneratorTool() {
    const [uuids, setUuids] = useState<string[]>([]);
    const [quantity, setQuantity] = useState([1]);

    const generateUuids = () => {
        const count = quantity[0];
        const newUuids = Array.from({ length: count }, () => crypto.randomUUID());
        setUuids(newUuids);
    };

    const copyAll = () => {
        navigator.clipboard.writeText(uuids.join('\n'));
    };

    const copyOne = (uuid: string) => {
        navigator.clipboard.writeText(uuid);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Fingerprint className="w-5 h-5" />
                        Configuration
                    </CardTitle>
                    <CardDescription>Generate random v4 UUIDs</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-4">
                        <div className="flex justify-between">
                            <label className="text-sm font-medium">Quantity: {quantity[0]}</label>
                        </div>
                        <Slider
                            value={quantity}
                            onValueChange={setQuantity}
                            min={1}
                            max={50}
                            step={1}
                        />
                    </div>
                    <Button onClick={generateUuids} className="w-full">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Generate UUIDs
                    </Button>
                </CardContent>
            </Card>

            {uuids.length > 0 && (
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Generated UUIDs</CardTitle>
                            <Button onClick={copyAll} variant="outline" size="sm">
                                <Copy className="w-4 h-4 mr-2" />
                                Copy All
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        {uuids.map((uuid, index) => (
                            <div key={index} className="flex gap-2">
                                <Input value={uuid} readOnly className="font-mono" />
                                <Button onClick={() => copyOne(uuid)} variant="ghost" size="icon">
                                    <Copy className="w-4 h-4" />
                                </Button>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
