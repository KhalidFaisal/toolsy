'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Image, Upload, Download } from 'lucide-react';
import imageCompression from 'browser-image-compression';

export function ImageCompressorTool() {
    const [originalFile, setOriginalFile] = useState<File | null>(null);
    const [compressedFile, setCompressedFile] = useState<Blob | null>(null);
    const [originalPreview, setOriginalPreview] = useState('');
    const [compressedPreview, setCompressedPreview] = useState('');
    const [quality, setQuality] = useState([80]);
    const [isCompressing, setIsCompressing] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && file.type.startsWith('image/')) {
            setOriginalFile(file);
            setCompressedFile(null);
            setCompressedPreview('');

            const reader = new FileReader();
            reader.onload = (e) => {
                setOriginalPreview(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCompress = async () => {
        if (!originalFile) return;

        setIsCompressing(true);
        try {
            const options = {
                maxSizeMB: 10,
                maxWidthOrHeight: 1920,
                useWebWorker: true,
                quality: quality[0] / 100,
            };

            const compressed = await imageCompression(originalFile, options);
            setCompressedFile(compressed);

            const reader = new FileReader();
            reader.onload = (e) => {
                setCompressedPreview(e.target?.result as string);
            };
            reader.readAsDataURL(compressed);
        } catch (error) {
            console.error('Compression failed:', error);
        } finally {
            setIsCompressing(false);
        }
    };

    const handleDownload = () => {
        if (!compressedFile) return;

        const url = URL.createObjectURL(compressedFile);
        const link = document.createElement('a');
        link.href = url;
        link.download = `compressed-${originalFile?.name || 'image.jpg'}`;
        link.click();
        URL.revokeObjectURL(url);
    };

    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    };

    const reductionPercentage = originalFile && compressedFile
        ? Math.round((1 - compressedFile.size / originalFile.size) * 100)
        : 0;

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Image className="w-5 h-5" />
                        Upload Image
                    </CardTitle>
                    <CardDescription>
                        Select an image to compress (JPG, PNG, WebP)
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                    />
                    <Button
                        onClick={() => fileInputRef.current?.click()}
                        variant="outline"
                        className="w-full"
                    >
                        <Upload className="w-4 h-4 mr-2" />
                        Choose Image
                    </Button>

                    {originalFile && (
                        <>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Compression Quality: {quality[0]}%</label>
                                <Slider
                                    value={quality}
                                    onValueChange={setQuality}
                                    min={10}
                                    max={100}
                                    step={5}
                                    className="py-4"
                                />
                            </div>

                            <Button
                                onClick={handleCompress}
                                disabled={isCompressing}
                                className="w-full"
                            >
                                {isCompressing ? 'Compressing...' : 'Compress Image'}
                            </Button>
                        </>
                    )}
                </CardContent>
            </Card>

            {originalFile && (
                <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Original</CardTitle>
                            <CardDescription>
                                Size: {formatFileSize(originalFile.size)}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {originalPreview && (
                                <img
                                    src={originalPreview}
                                    alt="Original"
                                    className="w-full rounded-lg border"
                                />
                            )}
                        </CardContent>
                    </Card>

                    {compressedFile && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Compressed</CardTitle>
                                <CardDescription>
                                    Size: {formatFileSize(compressedFile.size)} ({reductionPercentage}% smaller)
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {compressedPreview && (
                                    <img
                                        src={compressedPreview}
                                        alt="Compressed"
                                        className="w-full rounded-lg border"
                                    />
                                )}
                                <Button onClick={handleDownload} className="w-full">
                                    <Download className="w-4 h-4 mr-2" />
                                    Download Compressed
                                </Button>
                            </CardContent>
                        </Card>
                    )}
                </div>
            )}

            {!originalFile && (
                <Card>
                    <CardContent className="pt-6">
                        <p className="text-center text-muted-foreground">
                            Upload an image to get started
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
