import { useState, useEffect, useCallback } from "react";
import { GITHUB_API } from "../config/api";

/**
 * Custom hook to fetch real GitHub contribution data
 * @param {string} username - GitHub username
 * @returns {object} - Contribution data, loading state, error state, and refresh function
 */

const CACHE_KEY = "github_contributions_cache";
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
const GITHUB_TOKEN = import.meta.env.VITE_GITHUB_TOKEN || "";

/**
 * Get contribution level based on count
 */
const getContributionLevel = (count) => {
  if (count === 0) return "NONE";
  if (count <= 3) return "LOW";
  if (count <= 6) return "MEDIUM";
  if (count <= 10) return "HIGH";
  return "VERY_HIGH";
};

/**
 * Check if cached data is still valid
 */
const getCachedData = (username, year) => {
  try {
    const cached = localStorage.getItem(`${CACHE_KEY}_${username}_${year}`);
    if (!cached) return null;

    const { data, timestamp } = JSON.parse(cached);
    const now = Date.now();

    // Check if cache is still valid (less than 24 hours old)
    if (now - timestamp < CACHE_DURATION) {
      // Convert date strings back to Date objects
      if (data && data.contributions) {
        data.contributions = data.contributions.map((contribution) => ({
          ...contribution,
          date: new Date(contribution.date),
        }));
      }
      return data;
    }

    // Cache expired, remove it
    localStorage.removeItem(`${CACHE_KEY}_${username}_${year}`);
    return null;
  } catch (error) {
    console.error("Error reading cache:", error);
    return null;
  }
};

/**
 * Save data to cache
 */
const setCachedData = (username, year, data) => {
  try {
    const cacheObject = {
      data,
      timestamp: Date.now(),
    };
    localStorage.setItem(
      `${CACHE_KEY}_${username}_${year}`,
      JSON.stringify(cacheObject)
    );
  } catch (error) {
    console.error("Error saving to cache:", error);
  }
};

/**
 * Fetch contributions using GitHub Contributions API (CORS-friendly)
 */
const fetchViaContributionsAPI = async (username, year) => {
  try {
    const apiBase = GITHUB_API.contributionsApi.endsWith(username)
      ? GITHUB_API.contributionsApi
      : `${GITHUB_API.contributionsApi.replace(/\/$/, "")}/${username}`;

    const response = await fetch(`${apiBase}?y=${year}`, {
      headers: GITHUB_TOKEN
        ? {
            Authorization: `Bearer ${GITHUB_TOKEN}`,
          }
        : {},
    });

    if (!response.ok) {
      throw new Error("API request failed");
    }

    const data = await response.json();

    // Transform the data to our format
    const contributions = [];
    let totalContributions = 0;

    if (data.contributions) {
      data.contributions.forEach((contribution) => {
        const count = contribution.count;
        totalContributions += count;

        contributions.push({
          date: new Date(contribution.date),
          count: count,
          level: getContributionLevel(count),
        });
      });
    }

    return { contributions, totalContributions, year };
  } catch (error) {
    console.error("Contributions API error:", error);
    throw error;
  }
};

/**
 * Fetch contributions using GitHub GraphQL API (with public access)
 */
const fetchViaGraphQL = async (username, year) => {
  try {
    const fromDate = `${year}-01-01T00:00:00Z`;
    const toDate = `${year}-12-31T23:59:59Z`;

    const query = `
      query($username: String!, $from: DateTime!, $to: DateTime!) {
        user(login: $username) {
          contributionsCollection(from: $from, to: $to) {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  contributionCount
                  date
                }
              }
            }
          }
        }
      }
    `;

    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GITHUB_TOKEN}`,
      },
      body: JSON.stringify({
        query,
        variables: {
          username,
          from: fromDate,
          to: toDate,
        },
      }),
    });

    const result = await response.json();

    if (result.errors) {
      throw new Error(result.errors[0].message);
    }

    const calendar =
      result.data.user.contributionsCollection.contributionCalendar;
    const contributions = [];
    let totalContributions = calendar.totalContributions;

    calendar.weeks.forEach((week) => {
      week.contributionDays.forEach((day) => {
        contributions.push({
          date: new Date(day.date),
          count: day.contributionCount,
          level: getContributionLevel(day.contributionCount),
        });
      });
    });

    return { contributions, totalContributions, year };
  } catch (error) {
    console.error("GraphQL API error:", error);
    throw error;
  }
};

/**
 * Generate fallback demo data if APIs fail
 */
const generateFallbackData = (year) => {
  const contributions = [];
  const startDate = new Date(year, 0, 1);
  const endDate = new Date(year, 11, 31);

  // Calculate how many days to go back to get to Sunday
  const startDay = startDate.getDay();
  const adjustedStart = new Date(startDate);
  adjustedStart.setDate(startDate.getDate() - startDay);

  let currentDate = new Date(adjustedStart);
  let totalContributions = 0;

  // Create realistic patterns
  const projectSprints = [
    { start: 30, duration: 14, intensity: "high" },
    { start: 60, duration: 20, intensity: "very_high" },
    { start: 120, duration: 15, intensity: "medium" },
    { start: 180, duration: 25, intensity: "high" },
    { start: 240, duration: 18, intensity: "very_high" },
    { start: 300, duration: 12, intensity: "medium" },
  ];

  let dayIndex = 0;

  while (currentDate <= endDate || contributions.length < 371) {
    const dayOfWeek = currentDate.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    const inSprint = projectSprints.find(
      (sprint) =>
        dayIndex >= sprint.start && dayIndex < sprint.start + sprint.duration
    );

    let count = 0;

    if (inSprint) {
      if (inSprint.intensity === "very_high") {
        count = Math.floor(Math.random() * 15) + 8;
      } else if (inSprint.intensity === "high") {
        count = Math.floor(Math.random() * 8) + 5;
      } else {
        count = Math.floor(Math.random() * 5) + 3;
      }

      if (isWeekend) {
        count = Math.floor(count * 0.6);
      }
    } else {
      const randomChance = Math.random();
      if (isWeekend) {
        count = randomChance > 0.7 ? Math.floor(Math.random() * 3) + 1 : 0;
      } else {
        count = randomChance > 0.3 ? Math.floor(Math.random() * 5) + 1 : 0;
      }
    }

    totalContributions += count;

    contributions.push({
      date: new Date(currentDate),
      count: count,
      level: getContributionLevel(count),
    });

    currentDate.setDate(currentDate.getDate() + 1);
    dayIndex++;
  }

  return { contributions, totalContributions, year };
};

/**
 * Main hook
 */
const useGitHubContributions = (username, year = new Date().getFullYear()) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);

  const fetchContributions = useCallback(
    async (forceRefresh = false) => {
      setLoading(true);
      setError(null);
      setUsingFallback(false);

      try {
        // Check cache first
        if (!forceRefresh) {
          const cached = getCachedData(username, year);
          if (cached) {
            setData(cached);
            setLoading(false);
            setLastUpdated(Date.now());
            return;
          }
        }

        // Try multiple API methods in order
        let result;

        try {
          // Method 1: Try the CORS-friendly contributions API first
          result = await fetchViaContributionsAPI(username, year);
        } catch (apiError) {
          console.warn("Contributions API failed, trying GraphQL...", apiError);

          try {
            // Method 2: Try GraphQL (might fail without auth)
            result = await fetchViaGraphQL(username, year);
          } catch (graphqlError) {
            console.warn(
              "GraphQL API failed, using fallback data...",
              graphqlError
            );
            // Method 3: Use fallback data
            result = generateFallbackData(year);
            setUsingFallback(true);
            setError("Using demo data - GitHub API unavailable");
          }
        }

        setData(result);
        setLastUpdated(Date.now());

        // Cache the successful result
        if (!usingFallback) {
          setCachedData(username, year, result);
        }
      } catch (err) {
        console.error("Error fetching contributions:", err);
        setError(err.message || "Failed to fetch contributions");

        // Use fallback data on error
        const fallbackData = generateFallbackData(year);
        setData(fallbackData);
        setUsingFallback(true);
      } finally {
        setLoading(false);
      }
    },
    [username, year]
  );

  // Fetch on mount and when username/year changes
  useEffect(() => {
    fetchContributions();
  }, [fetchContributions]);

  // Refresh function
  const refresh = useCallback(() => {
    fetchContributions(true);
  }, [fetchContributions]);

  return {
    data,
    loading,
    error,
    lastUpdated,
    usingFallback,
    refresh,
  };
};

export default useGitHubContributions;
