"use server";

export interface Post {
  id: string;
  title: string;
  author: string;
  permalink: string;
  upvotes: number;
  comments: number;
  created_utc: number;
  thumbnail?: string;
  url?: string;
  flair?: string;
  flair_color?: string;
  preview_text?: string;
}

interface RedditPostData {
  id: string;
  title: string;
  author: string;
  permalink: string;
  score: number;
  num_comments: number;
  created_utc: number;
  thumbnail: string;
  url: string;
  link_flair_text: string;
  link_flair_background_color: string;
  selftext: string;
}

interface RedditResponse {
  data: {
    children: Array<{
      data: RedditPostData;
    }>;
  };
}

export async function getN8nPosts(): Promise<Post[]> {
  try {
    const response = await fetch(
      "https://www.reddit.com/r/n8n/top.json?limit=10&t=week",
      {
        next: { revalidate: 300 }, // Cache for 5 minutes
      },
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch reddit posts: ${response.statusText}`);
    }

    const json: RedditResponse = await response.json();

    return json.data.children.map((child) => {
      const data = child.data;
      return {
        id: data.id,
        title: data.title,
        author: data.author,
        permalink: `https://www.reddit.com${data.permalink}`,
        upvotes: data.score,
        comments: data.num_comments,
        created_utc: data.created_utc,
        thumbnail:
          data.thumbnail &&
          data.thumbnail !== "self" &&
          data.thumbnail !== "default"
            ? data.thumbnail
            : undefined,
        url: data.url,
        flair: data.link_flair_text,
        flair_color: data.link_flair_background_color,
        preview_text: data.selftext
          ? data.selftext.substring(0, 300) +
            (data.selftext.length > 300 ? "..." : "")
          : undefined,
      };
    });
  } catch (error) {
    console.error("Error fetching N8N posts:", error);
    return [];
  }
}
