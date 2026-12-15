import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FACE =
  "FACE LOCK: Mira Vale,34—narrow oval,high cheekbones,soft-square chin; wide-set almond hazel eyes,1 eye-width apart; straight thick brows,mole under L eye; narrow straight nose; thin upper/full lower lip,L corner up; warm-olive porous skin,nose freckles; centre-part black jaw-bob,blunt ends,widow's-peak hairline.";
const STYLE = "matte gouache,ink contour,flat ochre/teal/cream,paper grain,no gloss";
const LIGHT = "3200K warm key camera-L 45°,teal rim R,soft shadow,low contrast";
const TEMPLATE =
  "TEMPLATE:'[FACE]+[STYLE+LIGHT],POSE=¾-turn,WARDROBE=rust knit,CAMERA=50mm waist-up eye-level,SCENE=studio;same seed/face-ref;no age/hair change,filter,extra people.' Slots only;swap FACE=new character.";
const SCENES =
  "SCENES:1 studio/rust knit/¾-turn. 2 rainy tram/teal coat/glance back. 3 bakery/cream apron/tray—same mole,bob,palette,key-L.";
const CHECK =
  "CHECK(no=reject):eyes almond+gap,mole/brows/nose/lips,bob/hairline? key-L warm/rim teal? palette creep? hands 5 fingers,matte grain,not plastic? Regen slot only.";

const text = [FACE, `STYLE+LIGHT LOCK:${STYLE};${LIGHT}.`, TEMPLATE, SCENES, CHECK].join("\n") + "\n";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
try {
  mkdirSync("output", { recursive: true });
  writeFileSync(join("output", "entry.txt"), text, "utf8");
} catch {}
