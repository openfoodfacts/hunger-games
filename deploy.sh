#!/bin/bash

cd dist;
cp index.html 404.html;
# GitHub Pages serves 404.html with a 404 status for any page that has no file of its own,
# so every page of the app gets a copy of index.html:
# page.html answers /page and page/index.html answers /page/.
for page in insights questions eco-score green-score settings logos logos/search logos/product-search logos/deep-search ingredients ingredient-detection ingredient-spellcheck brandinator dashboard nutriscore inao nutrition flagged-images packaging books gala bugs; do
  mkdir -p "$page";
  cp index.html "$page.html";
  cp index.html "$page/index.html";
done
cd ..;
