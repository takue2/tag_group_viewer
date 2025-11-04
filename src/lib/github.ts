import { Tag } from '@/types/config';

export class GitHubClient {
  private baseUrl = 'https://api.github.com';

  async getTags(repoUrl: string): Promise<Tag[]> {
    const { owner, repo } = this.parseGitHubUrl(repoUrl);
    
    const headers: Record<string, string> = {};
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
    }
    
    try {
      const response = await fetch(`${this.baseUrl}/repos/${owner}/${repo}/tags`, {
        headers
      });
      
      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }
      
      const tags = await response.json();
      
      return tags.map((tag: any) => ({
        name: tag.name,
        date: tag.commit?.committer?.date || new Date().toISOString(),
        url: `https://github.com/${owner}/${repo}/releases/tag/${tag.name}`
      }));
    } catch (error) {
      console.error('Error fetching tags:', error);
      return [];
    }
  }

  private parseGitHubUrl(url: string): { owner: string; repo: string } {
    const match = url.match(/github\.com\/([^\/]+)\/([^\/]+)/);
    if (!match) {
      throw new Error('Invalid GitHub URL');
    }
    return {
      owner: match[1],
      repo: match[2].replace('.git', '')
    };
  }
}