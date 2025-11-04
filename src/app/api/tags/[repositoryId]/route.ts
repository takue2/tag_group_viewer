import { NextRequest, NextResponse } from 'next/server';
import { getConfig } from '@/lib/config';
import { GitHubClient } from '@/lib/github';
import { GitLabClient } from '@/lib/gitlab';
import { Tag, TagGroup } from '@/types/config';

export async function GET(
  request: NextRequest,
  { params }: { params: { repositoryId: string } }
) {
  try {
    const config = await getConfig();
    const repository = config.repositories.find(repo => repo.id === params.repositoryId);
    
    if (!repository) {
      return NextResponse.json({ error: 'Repository not found' }, { status: 404 });
    }

    let tags: Tag[] = [];
    
    if (repository.url.includes('github.com')) {
      const client = new GitHubClient();
      tags = await client.getTags(repository.url);
    } else if (repository.url.includes('gitlab.com')) {
      const client = new GitLabClient();
      tags = await client.getTags(repository.url);
    }

    const groupedTags = groupTagsByPattern(tags, repository.tagGroups);
    
    return NextResponse.json({
      repository,
      groupedTags
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

function groupTagsByPattern(tags: Tag[], tagGroups: TagGroup[]) {
  const grouped: Record<string, Tag[]> = {};
  
  tagGroups.forEach(group => {
    const regex = new RegExp(group.pattern);
    const matchingTags = tags
      .filter(tag => regex.test(tag.name))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    grouped[group.name] = matchingTags;
  });
  
  return grouped;
}