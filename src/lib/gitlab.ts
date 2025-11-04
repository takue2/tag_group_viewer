import { Tag } from '@/types/config';

export class GitLabClient {
  private baseUrl = 'https://gitlab.com/api/v4';

  async getTags(repoUrl: string): Promise<Tag[]> {
    const projectPath = this.parseGitLabUrl(repoUrl);
    const encodedPath = encodeURIComponent(projectPath);
    
    const headers: Record<string, string> = {};
    if (process.env.GITLAB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITLAB_TOKEN}`;
    }
    
    try {
      const response = await fetch(`${this.baseUrl}/projects/${encodedPath}/repository/tags`, {
        headers
      });
      
      if (!response.ok) {
        throw new Error(`GitLab API error: ${response.status}`);
      }
      
      const tags = await response.json();
      
      return tags.map((tag: any) => ({
        name: tag.name,
        date: tag.commit?.committed_date || new Date().toISOString(),
        url: `${repoUrl}/-/tags/${tag.name}`
      }));
    } catch (error) {
      console.error('Error fetching tags:', error);
      return [];
    }
  }

  private parseGitLabUrl(url: string): string {
    const match = url.match(/gitlab\.com\/(.+)/);
    if (!match) {
      throw new Error('Invalid GitLab URL');
    }
    return match[1].replace('.git', '');
  }
}