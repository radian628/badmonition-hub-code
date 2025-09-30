import express from "express";
import cors from "cors";
import * as esbuild from "esbuild";
import { watch } from "chokidar";

const app = express();

app.use(cors());

app.use("/static", express.static("public"));

let buildVersion = 0;

app.get("/version", (req, res) => {
  res.end(buildVersion.toString());
});

app.listen(9001);

watch("./public", { usePolling: true }).on("all", () => {
  buildVersion++;
});

const ctx = await esbuild.context({
  entryPoints: ["src/badmonition.ts"],
  outdir: "public",
  bundle: true,
  plugins: [
    // {
    //   name: "increment-build",
    //   setup(build) {
    //     build.onEnd(() => {
    //       buildVersion++;
    //     });
    //   },
    // },
  ],
});

ctx.watch();
