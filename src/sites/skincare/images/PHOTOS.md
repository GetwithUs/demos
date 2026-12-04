# Oruvi Skin photo slots

Product imagery is drawn in code (components/ProductVisual.tsx), so only these lifestyle photos are needed. Each file is a free Unsplash photo (Unsplash License: free to use and edit, no attribution required; each page was checked to be the free licence, not Unsplash+), cropped to the exact size the design uses. To swap one, replace the file under the same name and size (or the same aspect ratio, larger is fine), and update its alt text where the page uses it. Each photo is used once: the home page (`app/skincare/(shop)/page.tsx`) or the about page.

## Sources

| File          | Unsplash photo                          | Edits                           |
| ------------- | --------------------------------------- | ------------------------------- |
| hero.jpg      | https://unsplash.com/photos/uHCrVTaZ-o0 | Cropped                         |
| texture.jpg   | https://unsplash.com/photos/kD9qprR6HBI | Cropped and mirrored left-right |
| routine.jpg   | https://unsplash.com/photos/TV94u7ziL1A | Cropped                         |
| community.jpg | https://unsplash.com/photos/Bt05TbinesM | Cropped                         |
| founder.jpg   | https://unsplash.com/photos/PMdhuf3r8Sg | Cropped                         |
| about-lab.jpg | https://unsplash.com/photos/cuqp2Jzz_lY | Cropped                         |

The people shown are models, not the (made-up) brand's founder or customers. The founder's bio (`content/pages.ts`) gives 6 years of experience to fit her photo, and the routine photo is a daylight scene because the card over it is the morning routine. Indian models are preferred; several current photos show other models, and a brand using this template should replace them with its own.

## What each slot needs

| File          | Size (px)                                | Where it shows                                                                                     | What it should show                                                                                                                                                                                                             | Unsplash search phrase                            |
| ------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| hero.jpg      | 1200 x 1500 (4:5)                        | Home hero, right side, with a floating product card at the bottom left and a round badge top right | An Indian woman in her 20s with healthy, dewy skin holding a glass serum dropper near her cheek, soft natural daylight, warm neutral background, calm expression. Keep the lower left fairly plain (a product card sits there). | indian woman skincare serum dropper natural light |
| texture.jpg   | 1200 x 1200 (1:1)                        | Home "Know your actives" section, left                                                             | Macro close-up of clear serum drops and a swirl of white cream on glass or stone, soft green or neutral tones. A text card covers the bottom left corner.                                                                       | serum drops texture macro cream swatch            |
| routine.jpg   | 1000 x 1250 (4:5), shown cropped to fill | Home skin quiz band, left half                                                                     | A woman doing her morning skincare routine at a bathroom mirror, morning light, minimal bathroom, products on a shelf. A white routine card covers the bottom left.                                                             | morning skincare routine mirror bathroom woman    |
| community.jpg | 1400 x 1000 (7:5)                        | Home reviews section, left column (desktop only)                                                   | Three or four friends with different Indian skin tones laughing together outdoors or at a cafe, candid, warm light.                                                                                                             | indian friends laughing candid group              |
| founder.jpg   | 900 x 1100 (9:11)                        | About page, top left, with a product pack overlapping the bottom right corner                      | Portrait of the founder, a woman cosmetic chemist in her 30s, lab coat or smart casual, in a bright lab or studio, looking at the camera.                                                                                       | woman scientist portrait laboratory               |
| about-lab.jpg | 1600 x 1000 (16:10)                      | About page, "What we will always do" section                                                       | A small, clean formulation lab: glass beakers, droppers, a chemist's hands at work, soft daylight, Himalayan foothills feel if possible.                                                                                        | cosmetic formulation laboratory beakers           |

Six slots in total (the brief allows up to eight). Every slot is paired with a product render, card or colour block, so the pages look finished with the placeholders too.
