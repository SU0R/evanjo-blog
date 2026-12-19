import type { ComponentType } from "react";
import DeepWorkDigitalHabits from "./posts/deep-work-digital-habits.mdx";
import DontWasteYourLife from "./posts/dont-waste-your-life.mdx";
import LayingTheFoundations from "./posts/laying-the-foundations.mdx";
import PartTwoWhereIAmUpdate from "./posts/part-two-where-i-am-update.mdx";
import SuccessInPartTwo from "./posts/success-in-part-two-and-structure-of-part-three.mdx";
import ReflectionOnAiCoding from "./posts/reflection-on-my-coding-journey-with-ai.mdx";

export type Post = {
  slug: string;
  title: string;
  publishedAt: string;
  author: string;
  description: string;
  audio: {
    src: string;
    duration: string;
  };
  image?: {
    src: string;
    alt: string;
  };
  Content: ComponentType;
};

export const posts: Post[] = [
  {
    slug: "success-in-part-two-and-structure-of-part-three",
    title: "Success in Part II and Drafting the Structure of Part III",
    publishedAt: "2026-12-13",
    author: "Evan Jo",
    description:
      "Reflections on drafting Part II of Rooted Digital Habits, the direction of Part III, and goals for Christmas break.",
    audio: {
      src: "/media/entries/success-in-part-two-and-structure-of-part-three.wav",
      duration: "12:06",
    },
    Content: SuccessInPartTwo,
  },
  {
    slug: "part-two-where-i-am-update",
    title: "Part Two: Where I Am Update",
    publishedAt: "2026-11-23",
    author: "Evan Jo",
    description:
      "An update on the writing process, the structure of Part II of Rooted Digital Habits, and what comes next.",
    audio: {
      src: "/media/entries/part-two-where-i-am-update.wav",
      duration: "9:43",
    },
    Content: PartTwoWhereIAmUpdate,
  },
  {
    slug: "dont-waste-your-life",
    title: "Don't Waste Your Life by John Piper, Call to Faith.",
    publishedAt: "2026-10-31",
    author: "Evan Jo",
    description:
      "Reflections on John Piper's Don't Waste Your Life through four objects: a stopwatch, a flower, dice, and a pencil.",
    audio: {
      src: "/media/entries/dont-waste-your-life-october-31.wav",
      duration: "7:27",
    },
    Content: DontWasteYourLife,
  },
  {
    slug: "laying-the-foundations",
    title: "Laying the Foundations",
    publishedAt: "2026-10-15",
    author: "Evan Jo",
    description:
      "An update on Rooted Digital Habits, its developing structure, and the next steps in the writing process.",
    audio: {
      src: "/media/entries/laying-the-foundations-october-15.wav",
      duration: "6:25",
    },
    Content: LayingTheFoundations,
  },
  {
    slug: "deep-work-digital-habits",
    title: "Deep Work: A Look into My Own Habits on the Internet",
    publishedAt: "2026-08-17",
    author: "Evan Jo",
    description:
      "Reflections on Deep Work, motivation, technology, and building strongly rooted digital habits.",
    audio: {
      src: "/media/entries/digitalhabits-august-17.mp3",
      duration: "7:12",
    },
    Content: DeepWorkDigitalHabits,
  },
  {
    slug: "reflection-on-my-coding-journey-with-ai",
    title:
      "Reflection on my coding journey with AI: A blog For students looking to learn more about the developing technology.",
    publishedAt: "2026-08-05",
    author: "Evan Jo",
    description: "A blog For students looking to learn more about the developing technology.",
    audio: {
      src: "/media/entries/vibe-coding-principles-august-5.mp3",
      duration: "9:35",
    },
    Content: ReflectionOnAiCoding,
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
