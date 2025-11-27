'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Clock, ArrowRight } from 'lucide-react';

export function TimestampConverterTool() {
    const [timestamp, setTimestamp] = useState('');
    const [dateTime, setDateTime] = useState('');
    const [convertedData, setConvertedData] = useState<{
        unix: number;
        iso: string;
        utc: string;
        local: string;
    } | null>(null);

    const convertFromTimestamp = () => {
        try {
            const ts = parseInt(timestamp);
            if (isNaN(ts)) return;

            const date = new Date(ts * 1000); // Convert to milliseconds
            setConvertedData({
                unix: ts,
                iso: date.toISOString(),
                utc: date.toUTCString(),
                local: date.toLocaleString(),
            });
        } catch (err) {
            console.error('Invalid timestamp');
        }
    };

    const convertFromDateTime = () => {
        try {
            const date = new Date(dateTime);
            if (isNaN(date.getTime())) return;

            const unix = Math.floor(date.getTime() / 1000);
            setConvertedData({
                unix,
                iso: date.toISOString(),
                utc: date.toUTCString(),
                local: date.toLocaleString(),
            });
        } catch (err) {
            console.error('Invalid date');
        }
    };

    const useCurrentTime = () => {
        const now = new Date();
        const unix = Math.floor(now.getTime() / 1000);
        setTimestamp(unix.toString());
        setConvertedData({
            unix,
            iso: now.toISOString(),
            utc: now.toUTCString(),
            local: now.toLocaleString(),
        });
    };

    const copyValue = (value: string) => {
        navigator.clipboard.writeText(value);
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Clock className="w-5 h-5" />
                        Current Time
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Button onClick={useCurrentTime} variant="outline">
                        Use Current Timestamp
                    </Button>
                </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>From Unix Timestamp</CardTitle>
                        <CardDescription>
                            Enter a Unix timestamp (seconds since epoch)
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Input
                            type="number"
                            placeholder="1234567890"
                            value={timestamp}
                            onChange={(e) => setTimestamp(e.target.value)}
                        />
                        <Button onClick={convertFromTimestamp} disabled={!timestamp}>
                            <ArrowRight className="w-4 h-4 mr-2" />
                            Convert
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>From Date/Time</CardTitle>
                        <CardDescription>
                            Select a date and time to convert
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Input
                            type="datetime-local"
                            value={dateTime}
                            onChange={(e) => setDateTime(e.target.value)}
                        />
                        <Button onClick={convertFromDateTime} disabled={!dateTime}>
                            <ArrowRight className="w-4 h-4 mr-2" />
                            Convert
                        </Button>
                    </CardContent>
                </Card>
            </div>

            {convertedData && (
                <Card>
                    <CardHeader>
                        <CardTitle>Converted Formats</CardTitle>
                        <CardDescription>
                            Click on any value to copy it
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Unix Timestamp</label>
                            <div
                                onClick={() => copyValue(convertedData.unix.toString())}
                                className="p-3 bg-muted rounded-md font-mono text-sm cursor-pointer hover:bg-muted/80 transition-colors"
                            >
                                {convertedData.unix}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">ISO 8601</label>
                            <div
                                onClick={() => copyValue(convertedData.iso)}
                                className="p-3 bg-muted rounded-md font-mono text-sm cursor-pointer hover:bg-muted/80 transition-colors"
                            >
                                {convertedData.iso}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">UTC</label>
                            <div
                                onClick={() => copyValue(convertedData.utc)}
                                className="p-3 bg-muted rounded-md font-mono text-sm cursor-pointer hover:bg-muted/80 transition-colors"
                            >
                                {convertedData.utc}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Local Time</label>
                            <div
                                onClick={() => copyValue(convertedData.local)}
                                className="p-3 bg-muted rounded-md font-mono text-sm cursor-pointer hover:bg-muted/80 transition-colors"
                            >
                                {convertedData.local}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
