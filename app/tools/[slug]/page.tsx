import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getToolBySlug, getAllTools } from '@/lib/tools';
import { WordCounterTool } from '@/components/tools/WordCounterTool';
import { Base64Tool } from '@/components/tools/Base64Tool';
import { QRGeneratorTool } from '@/components/tools/QRGeneratorTool';
import { TimestampConverterTool } from '@/components/tools/TimestampConverterTool';
import { ImageCompressorTool } from '@/components/tools/ImageCompressorTool';
import { JsonFormatterTool } from '@/components/tools/JsonFormatterTool';
import { UuidGeneratorTool } from '@/components/tools/UuidGeneratorTool';
import { PasswordGeneratorTool } from '@/components/tools/PasswordGeneratorTool';
import { CaseConverterTool } from '@/components/tools/CaseConverterTool';
import { LoremIpsumTool } from '@/components/tools/LoremIpsumTool';
import { UrlEncoderTool } from '@/components/tools/UrlEncoderTool';
import { UnitConverterTool } from '@/components/tools/templates/UnitConverterTool';
import { TextTransformerTool } from '@/components/tools/templates/TextTransformerTool';
import { CalculatorTool } from '@/components/tools/templates/CalculatorTool';
import { ColorTool } from '@/components/tools/templates/ColorTool';
import { FormatterTool } from '@/components/tools/templates/FormatterTool';
import { HashTool } from '@/components/tools/templates/HashTool';
import { Button } from '@/components/ui/button';
import type { Metadata } from 'next';

interface ToolPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const tools = getAllTools();
    return tools.map((tool) => ({
        slug: tool.slug,
    }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
    const { slug } = await params;
    const tool = getToolBySlug(slug);

    if (!tool) {
        return {
            title: 'Tool Not Found - Toolsy',
        };
    }

    return {
        title: `${tool.name} - Toolsy`,
        description: tool.description,
    };
}

const toolComponents: Record<string, React.ComponentType> = {
    'word-counter': WordCounterTool,
    'base64-encoder': Base64Tool,
    'qr-generator': QRGeneratorTool,
    'timestamp-converter': TimestampConverterTool,
    'image-compressor': ImageCompressorTool,
    'json-formatter': JsonFormatterTool,
    'uuid-generator': UuidGeneratorTool,
    'password-generator': PasswordGeneratorTool,
    'case-converter': CaseConverterTool,
    'lorem-ipsum': LoremIpsumTool,
    'url-encoder': UrlEncoderTool,
};

export default async function ToolPage({ params }: ToolPageProps) {
    const { slug } = await params;
    const tool = getToolBySlug(slug);

    if (!tool) {
        notFound();
    }

    let ToolComponent = toolComponents[slug];

    // Handle generic templates
    if (!ToolComponent && tool.type) {
        if (tool.type === 'unit-converter' && tool.config) {
            // @ts-ignore
            ToolComponent = () => <UnitConverterTool config={tool.config} />;
        } else if (tool.type === 'text-transformer' && tool.config) {
            // @ts-ignore
            ToolComponent = () => <TextTransformerTool transformName={tool.config.transform} label={tool.name} />;
        } else if (tool.type === 'calculator' && tool.config) {
            // @ts-ignore
            ToolComponent = () => <CalculatorTool config={tool.config} />;
        } else if (tool.type === 'color' && tool.config) {
            // @ts-ignore
            ToolComponent = () => <ColorTool mode={tool.config.mode} />;
        } else if (tool.type === 'formatter' && tool.config) {
            // @ts-ignore
            ToolComponent = () => <FormatterTool type={tool.config.language as any} />;
        } else if (tool.type === 'hash' && tool.config) {
            // @ts-ignore
            ToolComponent = () => <HashTool algorithm={tool.config.algorithm} />;
        }
    }

    if (!ToolComponent) {
        notFound();
    }

    return (
        <div className="container px-4 py-8 max-w-5xl">
            <div className="mb-8">
                <Link href="/">
                    <Button variant="ghost" className="gap-2">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Tools
                    </Button>
                </Link>
            </div>

            <div className="mb-8 space-y-3">
                <h1 className="text-4xl font-bold">{tool.name}</h1>
                <p className="text-xl text-muted-foreground">{tool.description}</p>
            </div>

            <ToolComponent />
        </div>
    );
}
