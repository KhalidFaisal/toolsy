'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { QrCode, Download } from 'lucide-react';
import QRCodeStyling from 'qrcode';

export function QRGeneratorTool() {
    const [text, setText] = useState('');
    const [qrCodeUrl, setQrCodeUrl] = useState('');
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (text && canvasRef.current) {
            QRCodeStyling.toCanvas(canvasRef.current, text, {
                width: 256,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#FFFFFF',
                },
            });

            // Generate data URL for download
            QRCodeStyling.toDataURL(text, { width: 512, margin: 2 })
                .then((url) => setQrCodeUrl(url))
                .catch((err) => console.error(err));
        }
    }, [text]);

    const downloadQR = () => {
        if (qrCodeUrl) {
            const link = document.createElement('a');
            link.href = qrCodeUrl;
            link.download = 'qrcode.png';
            link.click();
        }
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <QrCode className="w-5 h-5" />
                        QR Code Generator
                    </CardTitle>
                    <CardDescription>
                        Enter text, URL, or any data to generate a QR code
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Input
                        type="text"
                        placeholder="Enter text or URL..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="text-lg"
                    />
                </CardContent>
            </Card>

            {text && (
                <Card>
                    <CardHeader>
                        <CardTitle>QR Code Preview</CardTitle>
                        <CardDescription>
                            Scan this QR code with your device
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center space-y-4">
                        <div className="p-4 bg-white rounded-lg">
                            <canvas ref={canvasRef} />
                        </div>
                        <Button onClick={downloadQR} disabled={!qrCodeUrl}>
                            <Download className="w-4 h-4 mr-2" />
                            Download QR Code
                        </Button>
                    </CardContent>
                </Card>
            )}

            {!text && (
                <Card>
                    <CardContent className="pt-6">
                        <p className="text-center text-muted-foreground">
                            Enter some text above to generate a QR code
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
