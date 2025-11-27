import toolsData from '@/data/tools.json';

export interface Tool {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  type?: string;
  config?: any;
}

export function getAllTools(): Tool[] {
  return toolsData as Tool[];
}

export function getToolBySlug(slug: string): Tool | undefined {
  return toolsData.find((tool) => tool.slug === slug) as Tool | undefined;
}

export function getToolsByCategory(category: string): Tool[] {
  return toolsData.filter((tool) => tool.category === category) as Tool[];
}

export function getCategories(): string[] {
  const categories = new Set(toolsData.map((tool) => tool.category));
  return Array.from(categories);
}

export function searchTools(query: string): Tool[] {
  const lowerQuery = query.toLowerCase();
  return toolsData.filter(
    (tool) =>
      tool.name.toLowerCase().includes(lowerQuery) ||
      tool.description.toLowerCase().includes(lowerQuery) ||
      tool.category.toLowerCase().includes(lowerQuery)
  ) as Tool[];
}
