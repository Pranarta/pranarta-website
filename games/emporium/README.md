# War of Emporium

The campaign is built in Godot 4.5. The editable game, illustrations, font licenses and test scenarios ship in the 0.18 source distribution. This portal contains its exported game and the tools needed to publish it.

## Talent notebook

The public page at [pranarta.com/jeux/emporium/talents](https://www.pranarta.com/jeux/emporium/talents) doubles as an offline file. There are no requests to fetch account information. The URL fragment represents two named classes and their six numerical selections. Both paths must belong to the catalogue. Shared previews leave the player's plans untouched.

From the repository root, use Node.js with sharp 0.34.5 installed. Supply the path to the `jeu` directory in the extracted Godot source distribution. The build packs the art, both languages, talent dependencies and all fifteen play styles into the HTML file.

```sh
node games/emporium/carnet/build.mjs /path/to/jeu
```

Generate a reference file by running the Godot test `notebook.gd` from the source distribution and saving its standard output. Compare the browser's selections against the game across all 936 paths.

```sh
node games/emporium/carnet/verify.mjs public/jeu/royaume/talents.html /path/to/replies.txt
```

## Updating the web export

Use the first twelve digits of each campaign's SHA-256 digest in its file name. Keep the existing packs for clients with earlier launch scripts. Update the pack name, byte count and hash in the web loader before generating the optional upgrade hint. Run the following in `public/jeu/royaume` with the appropriate previous and next pack names.

```sh
python3 ../../../games/emporium/pack-prefix.py index.html campagne-34e7329ead3a.pck campagne-aec4ffb591fd.pck
```

The loader only reuses an existing cache entry after checking its digest. It verifies the complete new file again after receiving the remaining bytes. Set `upgrade` to `null` when shipping without a base pack. A first visit works independently of the earlier export.
