import { useEffect, useState } from "react";
import { GoStar, GoRepoForked } from "react-icons/go";
import styles from "../stylesheets/components/GithubStatistics.module.sass";
import { isRecord } from "../utils/guards";

const { numbers, main, innerMain } = styles;

interface GithubStatisticsProps {
  username: string;
  repo: string;
  className?: string | null;
}

interface GithubRepoResponse {
  stargazers_count: number;
  forks_count: number;
}

const isGithubRepoResponse = (value: unknown): value is GithubRepoResponse =>
  isRecord(value) &&
  typeof value.stargazers_count === "number" &&
  typeof value.forks_count === "number";

const GithubStatistics = ({
  username,
  repo,
  className = null
}: GithubStatisticsProps) => {
  const [githubStats, setGithubStats] = useState<GithubRepoResponse | null>(
    null
  );

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch(
          `https://api.github.com/repos/${username}/${repo}`
        );
        if (!response.ok) {
          throw new Error(`GitHub API responded with ${response.status}`);
        }

        const body: unknown = await response.json();
        if (!isGithubRepoResponse(body)) {
          throw new Error("Unexpected GitHub API response");
        }

        setGithubStats(body);
      } catch (error) {
        console.log(`Error while calling GitHub API: ${error}`);
      }
    };

    void load();
  }, [username, repo]);

  return (
    <div className={`${className} ${main}`}>
      <div className={innerMain}>
        <GoStar />
        <p className={numbers}>{githubStats?.stargazers_count ?? "-"}</p>
        <GoRepoForked />
        <p className={numbers}>{githubStats?.forks_count ?? "-"}</p>
      </div>
    </div>
  );
};

export default GithubStatistics;
