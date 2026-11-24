import { novemberPosts } from "./lib/blog-posts-november.ts";

function wordsIn(post: (typeof novemberPosts)[number]) {
  const text = post.blocks
    .map((block) => {
      if (block.type === "ul") return block.items.join(" ");
      if (block.type === "faq") {
        return block.items
          .map((item) => `${item.question} ${item.answer}`)
          .join(" ");
      }
      return block.text;
    })
    .join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

for (const post of novemberPosts) {
  const n = wordsIn(post);
  const status = n >= 1500 && n <= 1800 ? "OK" : n < 1500 ? "SHORT" : "LONG";
  console.log(`${post.slug}: ${n} (${status})`);
}
