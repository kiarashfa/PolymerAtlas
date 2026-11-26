# Third-party material

PolymerAtlas includes or relies on the third-party material listed here. Each item stays under its own license, and the KFA Source-Available License does not apply to it.

## Software

| Name | Used for | License |
| --- | --- | --- |
| [3Dmol.js](http://3dmol.org) 2.5.5 (vendored in `public/vendor/3Dmol.min.js`) | Interactive 3D molecule viewer | BSD-3-Clause (includes GLmol, Three.js and jQuery code, see License texts) |
| [RDKit JS](https://www.rdkitjs.com) (`@rdkit/rdkit` 2025.3.4-1.0.0, vendored in `public/vendor/rdkit/`) | Drawing and measuring structures in the browser (WebAssembly build) | BSD-3-Clause |
| [KaTeX](https://katex.org) 0.19.1 | Typeset equations (rendered at build time; its stylesheet and fonts are served to visitors) | MIT |
| [React](https://react.dev) and React DOM 19.2.7 | The interactive constellation view | MIT |
| [Astro](https://astro.build) 7 and `@astrojs/react` | Site framework, client-side page transitions and the React island loader | MIT |
| [Pagefind](https://github.com/Pagefind/pagefind) 1.5.2 | Site search (its search script is served to visitors) | MIT |

## Fonts

| Font | License | Source |
| --- | --- | --- |
| KaTeX fonts (KaTeX_Main, KaTeX_Math, KaTeX_AMS, KaTeX_Size1 to KaTeX_Size4, and the other KaTeX_ families), served with the equation stylesheet | SIL Open Font License 1.1 | Copyright (c) 2009-2010 Design Science, Inc. and copyright (c) 2014-2018 Khan Academy, with Reserved Font Names KaTeX_Main and the like. Distributed with [KaTeX](https://katex.org). License: <http://scripts.sil.org/OFL> |

The page text itself uses fonts already installed on the visitor's device (for example Palatino, Garamond, Constantia and Segoe UI). No other font files are served.

Copies of Cormorant Garamond (Copyright 2015 The Cormorant Project Authors, github.com/CatharsisFonts/Cormorant) and Inter (Copyright 2016 The Inter Project Authors, https://github.com/rsms/inter) are kept in `scripts/brand/fonts/`, under the SIL Open Font License 1.1 with their license text in `FONT-LICENSES.txt`. They are used only to draw the social preview image and are not served by the site.

## Data and services

| Name | Used for | Terms |
| --- | --- | --- |
| [Wikimedia Commons](https://commons.wikimedia.org/) | Source of the historical photographs (see Media) | [Reuse of content](https://commons.wikimedia.org/wiki/Commons:Reuse_of_content_outside_Wikimedia) and the license named on each file page |
| [PubChem](https://pubchem.ncbi.nlm.nih.gov/) | Resolving a typed chemical name to a structure in the molecule tool (the name is sent to it) | [NCBI policies](https://www.ncbi.nlm.nih.gov/home/about/policies/) |
| [NCI Chemical Identifier Resolver](https://cactus.nci.nih.gov/chemical/structure) | Second resolver for names PubChem does not find | Terms on the service site |
| [Google Analytics](https://www.googletagmanager.com/) (gtag.js) | Visit statistics, loaded only after the visitor accepts it in the cookie bar | [Google Terms of Service](https://policies.google.com/terms) |
| [PythonAnywhere](https://www.pythonanywhere.com/) | Hosts the project's own chemistry and property-prediction web services, called from the molecule and predictor tools | [PythonAnywhere terms](https://www.pythonanywhere.com/terms/) |
| Reference handbooks and literature | Property values and history, cited entry by entry in `references.bib` (115 entries) | Each work stays under its publisher's copyright; only citations are kept |

The two main reference handbooks are George Wypych, *Handbook of Polymers* (2nd edition, ChemTec Publishing, 2016) and James E. Mark (editor), *Polymer Data Handbook* (Oxford University Press, 1999). The site's About page says property values are taken from these two books and from the literature and encyclopedias each entry cites.

## Media

**Historical photographs, from Wikimedia Commons.** 413 photographs and documents set into the polymer, concept and biography narratives (382 in 89 polymer entries and 31 in 7 concept pages). Each carries its author, license and a link to its Commons file page in the `historical_images` field of the entry's data file (`src/content/polymerData/*.json` and `src/content/conceptData/*.json`). The same credits are shown, plate by plate, in the "Illustrations" list at the foot of each page that uses one. Licenses as recorded in the data:

- Public domain: 184
- CC0: 20
- CC BY 2.0: 22, CC BY 3.0: 7, CC BY 4.0: 10
- CC BY-SA 2.0: 16, CC BY-SA 2.5: 3, CC BY-SA 3.0: 69 (plus 1 "de", 1 "cz" and 2 "igo" variants), CC BY-SA 4.0: 70
- "No restrictions" (the rights statement attached to Digital Public Library of America items on Commons): 7
- "Attribution": 1

Photographs are shown as published on Commons, stored as WebP in the site. Where the file page names no author, the data records "Unknown author".

## License texts

<details>
<summary>SIL Open Font License 1.1</summary>

```
KaTeX fonts: Copyright (c) 2009-2010 Design Science, Inc. and Copyright (c) 2014-2018 Khan Academy (<www.khanacademy.org>), with Reserved Font Names KaTeX_Main and the like (the license text for these fonts is the standard SIL OFL 1.1 below)
Cormorant Garamond: Copyright 2015 The Cormorant Project Authors (github.com/CatharsisFonts/Cormorant)
Inter: Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```

</details>

<details>
<summary>BSD 3-Clause License</summary>

```
BSD 3-Clause License

3Dmol.js: Copyright (c) 2014, University of Pittsburgh and contributors
RDKit JS: Copyright (c) 2021-2022, Valence Discovery Inc., Greg Landrum, Paolo Tosco, and other RDKit contributors
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

</details>

<details>
<summary>MIT License</summary>

```
MIT License

KaTeX: Copyright (c) 2013-2020 Khan Academy and other contributors
React and React DOM: Copyright (c) Meta Platforms, Inc. and affiliates
Astro and @astrojs/react: Copyright (c) 2021 Fred K. Schott; parts Copyright (c) 2020 sveltejs/kit contributors; parts Copyright (c) 2019-present, Yuxi (Evan) You and Vite contributors
Pagefind: Copyright (c) Pagefind
Three.js (in 3Dmol.js): Copyright (c) 2010-2012 three.js Authors
jQuery (in 3Dmol.js): Copyright (c) 2011 John Resig
GLmol (in 3Dmol.js): Copyright (c) 2011-2012, biochem_fan (dual license of MIT or LGPL3)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

</details>
