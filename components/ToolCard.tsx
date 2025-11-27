import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import * as Icons from 'lucide-react';
import { Tool } from '@/lib/tools';

interface ToolCardProps {
    tool: Tool;
}

export function ToolCard({ tool }: ToolCardProps) {
    const IconComponent = (Icons as any)[tool.icon] || Icons.Wrench;

    return (
        <Link href={`/tools/${tool.slug}`}>
            <Card className="h-full transition-all duration-300 hover:shadow-lg hover:scale-105 hover:border-primary/50 cursor-pointer group">
                <CardHeader>
                    <div className="flex items-start justify-between mb-3">
                        <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                            <IconComponent className="w-6 h-6 text-primary" />
                        </div>
                        <Badge variant="secondary" className="text-xs">
                            {tool.category}
                        </Badge>
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                        {tool.name}
                    </CardTitle>
                    <CardDescription className="text-sm">
                        {tool.description}
                    </CardDescription>
                </CardHeader>
            </Card>
        </Link>
    );
}
