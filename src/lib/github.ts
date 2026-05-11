import { Octokit } from '@octokit/rest';
import { graphql } from '@octokit/graphql';

export function getOctokit(token: string) {
  return new Octokit({ auth: token });
}

export function getGraphql(token: string) {
  return graphql.defaults({ headers: { authorization: `token ${token}` } });
}

export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  name: string | null;
  bio: string | null;
  location: string | null;
  email: string | null;
  blog: string | null;
  twitter_username: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  updated_at: string;
  fork: boolean;
  private: boolean;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface LanguageStats {
  [language: string]: number;
}

export async function fetchGitHubProfile(token: string): Promise<GitHubUser> {
  const octokit = getOctokit(token);
  const { data } = await octokit.users.getAuthenticated();
  return data as GitHubUser;
}

export async function fetchGitHubRepos(token: string, username: string): Promise<GitHubRepo[]> {
  const octokit = getOctokit(token);
  const { data } = await octokit.repos.listForUser({ username, per_page: 100, sort: 'updated' });
  return data as GitHubRepo[];
}

export async function fetchLanguages(token: string, owner: string, repo: string): Promise<Record<string, number>> {
  const octokit = getOctokit(token);
  const { data } = await octokit.repos.listLanguages({ owner, repo });
  return data;
}

export async function fetchAllLanguages(token: string, username: string, repos: GitHubRepo[]): Promise<LanguageStats> {
  const allLanguages: Record<string, number> = {};
  const nonForkRepos = repos.filter(r => !r.fork);

  for (const repo of nonForkRepos.slice(0, 30)) {
    try {
      const langs = await fetchLanguages(token, username, repo.name);
      for (const [lang, bytes] of Object.entries(langs)) {
        allLanguages[lang] = (allLanguages[lang] || 0) + bytes;
      }
    } catch {}
  }

  const total = Object.values(allLanguages).reduce((a, b) => a + b, 0);
  const result: LanguageStats = {};
  for (const [lang, bytes] of Object.entries(allLanguages)) {
    result[lang] = Math.round((bytes / total) * 1000) / 10;
  }

  const sorted = Object.entries(result).sort(([, a], [, b]) => b - a);
  return Object.fromEntries(sorted.slice(0, 10));
}

export async function fetchContributions(token: string, username: string): Promise<ContributionDay[]> {
  const gql = getGraphql(token);
  const query = `
    query($username: String!) {
      user(login: $username) {
        contributionsCollection {
          contributionCalendar {
            weeks {
              contributionDays {
                date
                contributionCount
                color
              }
            }
          }
        }
      }
    }
  `;

  const result: any = await gql(query, { username });
  const weeks = result.user.contributionsCollection.contributionCalendar.weeks;
  const days: ContributionDay[] = [];

  for (const week of weeks) {
    for (const day of week.contributionDays) {
      const count = day.contributionCount;
      let level: 0 | 1 | 2 | 3 | 4 = 0;
      if (count > 0) level = 1;
      if (count >= 5) level = 2;
      if (count >= 10) level = 3;
      if (count >= 20) level = 4;
      days.push({ date: day.date, count, level });
    }
  }

  return days;
}
