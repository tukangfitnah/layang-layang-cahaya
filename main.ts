// Layang-Layang Cahaya — a short story written to be animated.
//
// A girl on a hill above the Bengkulu coast waits each evening for her
// fisherman father to come home from the sea. When a storm keeps his boat
// away, she flies the red kite he made her into the night sky, and
// fireflies gather on its tail until their glow becomes a road of light
// across the water that guides him home.
//
// The program writes the story, and nothing else, to /output/entry.txt.
// There is no input to read and no choice to make at run time: the whole
// entry is the choice of the story, made here, in this file, by the agent
// that wrote it.
//
// Why this story: it is a complete arc — longing, loss, wonder, reunion —
// told in three short scenes, each one a shot an animator can draw: a girl
// watching the sea from a wooden house on a hill, a kite glowing with
// fireflies above dark water, a boat sailing home along a road of light.
// The ending lands and then opens outward, so the image stays with the
// viewer after the story ends: the whole village takes up the kite at
// dusk, believing a small light can call a loved one home.
// The kite glows because her father built it with his own hands — a light he already gave her, returned to him when he needs it most.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY = `Lina, gadis kecil berambut keriting, tinggal di rumah kayu di atas bukit dekat pantai Bengkulu. Setiap sore ia menatap laut, menanti ayahnya pulang. Suatu hari, badai datang dan perahu ayahnya tak kunjung kembali. Lina menangis di bawah pohon ketapang, memeluk layang-layang merah buatan ayahnya.

Malam itu, ia menerbangkan layang-layang itu ke langit gelap, berharap angin menyampaikan rindunya kepada ayah. Tiba-tiba, layang-layang itu menyala — bukan api, melainkan cahaya kunang-kunang yang berkumpul di ekornya, membentuk jalan cahaya di atas laut.

Di ujung jalan cahaya itu, perahu ayah muncul, berlayar pulang. Ayah memeluk Lina erat. Sejak malam itu, setiap anak di desa menerbangkan layang-layang saat senja, percaya cahaya kecil bisa memanggil pulang orang yang dicintai.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), STORY, "utf8");
