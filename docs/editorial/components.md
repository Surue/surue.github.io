# MDX components

Components available in `.mdx` posts. Plain `.md` posts can use markdown only, so
rename a post to `.mdx` before using any of these.

Import each component at the top of the file, after the frontmatter:

```mdx
import Admonition from "@/components/Admonition.astro";
```

## Headings

Write sections with `#` (top level), `##` and `###`. The site demotes every
content heading by one level, because the layout renders the post title as the
page's only `<h1>`. The "On this page" table of contents lists the first two
levels (`#` and `##`).

## Admonition

A callout box for notes, tips and warnings.

```mdx
import Admonition from "@/components/Admonition.astro";

<Admonition type="tip" title="Key idea">
Separate the logical structure (what is possible) from its spatial representation.
</Admonition>
```

| Prop    | Values                                                   | Default            |
| ------- | -------------------------------------------------------- | ------------------ |
| `type`  | `note`, `info`, `tip`, `warning`, `important`            | `note`             |
| `title` | Any text                                                 | Name of the `type` |

Use `tip` for key ideas, `warning` for common mistakes, and `important` for
things that break when they are ignored. Keep one admonition per section at
most.

## Exercise and Solution

An exercise for the reader, with an answer that stays hidden until the reader
opens it.

```mdx
import Exercise from "@/components/Exercise.astro";
import Solution from "@/components/Solution.astro";

<Exercise title="Count the edges" difficulty="easy">
How many edges can an undirected graph with 5 nodes have at most?

<Solution>
10, from |V| (|V| − 1) / 2.
</Solution>
</Exercise>
```

| Component  | Prop         | Values                    | Default             |
| ---------- | ------------ | ------------------------- | ------------------- |
| `Exercise` | `title`      | Any text                  | none                |
| `Exercise` | `difficulty` | `easy`, `medium`, `hard`  | none                |
| `Solution` | `summary`    | Text of the toggle        | `Show the solution` |

Leave a blank line between the component tags and markdown content, or MDX
renders the content as plain text.

## Steps

Numbered steps for tutorials. Wrap a markdown ordered list. The first line of
each item is shown in bold as the step title.

```mdx
import Steps from "@/components/Steps.astro";

<Steps>

1. Create the project

   Open Unity Hub and create a 3D (URP) project.

2. Add the graph script

   ```csharp
   public class Graph : MonoBehaviour { }
   ```

</Steps>
```

Indent the content of each step by three spaces so it stays inside the list
item.

## ImageWithCaption (figure)

An optimised image with a caption and an optional source link.

```mdx
import ImageWithCaption from "@/components/ImageWithCaption.astro";
import deadCellsGraph from "@/assets/images/posts/ProceduralGraphGeneration/dead_cells_graph.png";

<ImageWithCaption
  src={deadCellsGraph}
  alt="Graph drawn over the first level of Dead Cells"
  caption="Each node is a room, each edge a corridor."
  source="https://example.com/original"
/>
```

| Prop      | Values                                 | Default |
| --------- | -------------------------------------- | ------- |
| `src`     | Imported image (preferred) or URL      | —       |
| `alt`     | Description of the image (required)    | —       |
| `caption` | Any text                               | none    |
| `source`  | URL of the original image              | none    |
| `float`   | `left`, `right`, `none`                | `none`  |

Store images in `src/assets/images/posts/<post-folder>/` and import them, so
Astro resizes them. Convert animated GIFs to animated WebP (see the README).

## Video

A captioned video, from a file or from YouTube.

```mdx
import Video from "@/components/Video.astro";

<Video src="/videos/pathfinding.mp4" caption="A* exploring the grid." />
<Video youtube="VIDEO_ID" title="Dead Cells level tour" caption="..." />
<Video src="/videos/loop.mp4" loop title="Particles burst" />
```

| Prop      | Values                                                      | Default |
| --------- | ----------------------------------------------------------- | ------- |
| `src`     | Path of a file in `public/`                                 | —       |
| `youtube` | YouTube video id (embedded through youtube-nocookie.com)    | —       |
| `title`   | Accessible name of the video                                | `Video` |
| `caption` | Any text                                                    | none    |
| `poster`  | Path of a still image shown before playback                 | none    |
| `loop`    | Plays muted, looping and automatically, without controls    | `false` |

Give either `src` or `youtube`. Short silent clips are lighter as animated WebP
images.

## Columns

Places blocks side by side. They stack on narrow screens.

```mdx
import Columns from "@/components/Columns.astro";

<Columns columns={2} gap="1.5rem">
  <div>...</div>
  <div>...</div>
</Columns>
```

| Prop      | Values      | Default  |
| --------- | ----------- | -------- |
| `columns` | `2`, `3`    | `2`      |
| `gap`     | CSS length  | `1.5rem` |

## GraphDemo

An interactive graph (React Flow), used in the procedural generation course.
Define a preset with `defineGraphPreset` from `@/data/graph-presets`, then
render it with `client:visible`:

```mdx
import GraphDemo from "@/components/GraphDemo";
import { defineGraphPreset } from "@/data/graph-presets";

export const simpleGraph = defineGraphPreset({ /* nodes, edges, steps */ });

<GraphDemo client:visible {...simpleGraph} />
```

See `src/content/posts/pcg-graphs-mathematics.mdx` for complete presets, and
`src/data/graph-types.ts` for the available options.

## Maths and code

- Inline maths: `$|V|$`. Display maths: a `$$ ... $$` block (KaTeX).
- Code blocks: fenced blocks with a language, e.g. ` ```csharp `. Add a title
  with ` ```csharp title="Graph.cs" `, and highlight lines with `{3-5}`
  (Expressive Code).

## Course frontmatter

Posts that belong to a course set these fields. The layout shows them at the
top of the article:

```yaml
type: course
series: pcg-graphs        # id of a file in src/content/series/
series_order: 2
level: intermediate
objectives:               # "In this episode"
  - Implement an adjacency list in C#
prerequisites:            # "Before you start"
  - Episode 1 of the series
estimated_time: 45 min    # optional, replaces the computed reading time
draft: true               # listed as "coming soon" on the course page
```
