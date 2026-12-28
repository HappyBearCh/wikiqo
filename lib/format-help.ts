/**
 * Practical help for each format guide: what sets the style's Wikipedia
 * citation apart, a fill-in template and the mistakes people make with it.
 *
 * Kept out of lib/formats.ts because the generator, a client component,
 * imports that file and needs none of this. Templates and the comparison
 * columns are tested against buildCitations(), so they can't drift from what
 * the generator produces.
 */

export type FormatHelp = {
  /** Opening paragraph and meta description; unique to the page. */
  lead: string;
  /** Fill-in form: `{braces}` are blanks, `*asterisks*` are italics. Code formats have none. */
  template?: string;
  /** What the citation opens with, and when it needs an access date. */
  compare?: { first: "Article title" | "Wikipedia" | "Wikipedia contributors"; accessed: "Always" | "Live article only" | "Never" };
  mistakes: string[];
};

export const FORMAT_HELP: Record<string, FormatHelp> = {
  apa: {
    lead: "In APA 7, a Wikipedia reference starts with the article title, then the full date of the revision, “In Wikipedia” and a link to the archived version.",
    template: "{Article title}. ({Year, Month Day}). In *Wikipedia*. {Permanent link}",
    compare: { first: "Article title", accessed: "Live article only" },
    mistakes: [
      "Writing “Wikipedia” or “Wikipedia contributors” as the author. In APA the article title moves into the author position.",
      "Using “n.d.” for the date. Every revision has a date, shown in the page history.",
      "Keeping “Retrieved … from” in front of a permanent link. It belongs only with the live address, which can change.",
      "Italicising the article title. Only Wikipedia, the larger work, is in italics.",
    ],
  },
  mla: {
    lead: "In MLA 9, cite a Wikipedia article by its title in quotation marks, with Wikipedia as the italicised container, the revision date, the URL and an access date.",
    template: "“{Article title}.” *Wikipedia*, Wikimedia Foundation, {Day Mon. Year}, {Link without https://}. Accessed {Day Mon. Year read}.",
    compare: { first: "Article title", accessed: "Always" },
    mistakes: [
      "Putting the year in the parenthetical citation. MLA uses only the title, as in (“Moon”).",
      "Looking for a page or paragraph number. The article has none, so leave it out.",
      "Leaving https:// on the URL, or writing months of five letters or more in full.",
      "Listing Wikipedia as the author. It is the container, so it comes after the article title.",
    ],
  },
  chicago: {
    lead: "Chicago cites Wikipedia in a footnote or endnote, with the time the article was last modified. Here are the note, short-note and author–date forms.",
    template: "Wikipedia, “{Article title},” last modified {Month Day, Year}, {HH:MM} (UTC), {Permanent link}.",
    compare: { first: "Wikipedia", accessed: "Never" },
    mistakes: [
      "Adding “s.v.” before the entry title. Older guides show it, but the 18th edition no longer recommends it.",
      "Giving an access date instead of the date the article was last modified.",
      "Adding a bibliography entry by default. Notes are normally enough for Wikipedia unless your instructor asks for more.",
      "Mixing the two systems. Use notes or author–date throughout a paper, not both.",
    ],
  },
  harvard: {
    lead: "Harvard referencing names “Wikipedia contributors” as the author, followed by the year, the article title in single quotation marks, the URL and an accessed date.",
    template: "Wikipedia contributors ({Year}) ‘{Article title}’, *Wikipedia, The Free Encyclopedia*. Available at: {Permanent link} (Accessed: {Day Month Year read}).",
    compare: { first: "Wikipedia contributors", accessed: "Always" },
    mistakes: [
      "Assuming there is one Harvard style. If your university publishes its own version, its punctuation wins over the form shown here.",
      "Using the year you read the article. The year in parentheses is the year the revision was saved.",
      "Leaving out the accessed date. It stays even when you use a permanent link.",
      "Citing two articles from the same year as the same source. Add letters to the year: 2024a, 2024b.",
    ],
  },
  asa: {
    lead: "ASA style cites Wikipedia with “Wikipedia contributors” as the author, the year standing alone, and a retrieval date followed by the URL in parentheses.",
    template: "Wikipedia contributors. {Year}. “{Article title}.” *Wikipedia, The Free Encyclopedia*. Retrieved {Month Day, Year read} ({Permanent link}).",
    compare: { first: "Wikipedia contributors", accessed: "Always" },
    mistakes: [
      "Putting a comma between author and year in the text. ASA writes (Wikipedia contributors 2024).",
      "Putting the year in parentheses in the reference list, as APA does. In ASA it stands alone between full stops.",
      "Dropping the retrieval date because the link is permanent. ASA keeps it.",
    ],
  },
  ieee: {
    lead: "In IEEE style a Wikipedia article is a numbered reference: the title in quotation marks, the revision date, an access date and “[Online]. Available:” with the link.",
    template: "[{No.}] “{Article title},” *Wikipedia, The Free Encyclopedia*, {Mon. Day, Year}. Accessed: {Mon. Day, Year read}. [Online]. Available: {Permanent link}",
    compare: { first: "Article title", accessed: "Always" },
    mistakes: [
      "Sorting the reference list alphabetically. IEEE lists sources in the order you first cite them.",
      "Leaving the number as [1]. The generator can't know your list, so change it to the article's own position.",
      "Giving the article a new number each time you cite it. It keeps its first number throughout.",
      "Adding a full stop after the URL, where it can be mistaken for part of the address.",
    ],
  },
  acs: {
    lead: "ACS style cites a Wikipedia article like a web page: its title, Wikipedia in italics, the revision date, the URL and an access date written year first.",
    template: "({No.}) {Article title}. *Wikipedia*, {Month Day, Year}. {Permanent link} (accessed {YYYY-MM-DD read}).",
    compare: { first: "Article title", accessed: "Always" },
    mistakes: [
      "Writing the access date like the revision date. ACS spells out the first and puts the second in numbers, as in 2025-01-15.",
      "Putting the article title in quotation marks or italics. Only Wikipedia is italicised.",
      "Mixing citation systems. Pick superscript numbers, italic numbers or author–date, whichever your journal or course uses.",
    ],
  },
  ama: {
    lead: "AMA style lists a Wikipedia article by title, then Wikipedia in italics, an “Updated” date, an “Accessed” date and the URL, cited by a superscript number.",
    template: "{Article title}. *Wikipedia*. Updated {Month Day, Year}. Accessed {Month Day, Year read}. {Permanent link}",
    compare: { first: "Article title", accessed: "Always" },
    mistakes: [
      "Swapping the two dates. “Updated” is when the revision was saved, and “Accessed” is when you read it.",
      "Placing the superscript before a full stop or comma. In AMA it goes after them.",
      "Citing Wikipedia for a clinical claim. Follow the article's footnote to the study or guideline and cite that instead.",
    ],
  },
  vancouver: {
    lead: "Vancouver style credits “Wikipedia contributors”, marks the article [Internet], and gives the revision date and the date you cited it, both year first.",
    template: "Wikipedia contributors. {Article title} [Internet]. Wikipedia, The Free Encyclopedia; {Year Mon Day}, {HH:MM} UTC [cited {Year Mon Day read}]. Available from: {Permanent link}",
    compare: { first: "Wikipedia contributors", accessed: "Always" },
    mistakes: [
      "Forgetting [Internet] after the title, which tells the reader this is an online source.",
      "Writing dates day first. Vancouver uses year, abbreviated month, day, with no full stops: 2025 Jan 15.",
      "Italicising titles or putting them in quotation marks. This format uses neither.",
      "Assuming one in-text form. Journals differ between (1), [1] and a superscript, so check the author instructions.",
    ],
  },
  cse: {
    lead: "CSE style gives a Wikipedia article's title in plain type, the encyclopedia's name and an “updated” date in square brackets, then the link.",
    template: "{No.}. {Article title}. Wikipedia, The Free Encyclopedia; [updated {Year Mon Day}]. {Permanent link}",
    compare: { first: "Article title", accessed: "Live article only" },
    mistakes: [
      "Copying a citation–sequence reference into a name–year paper. Check which of the three CSE systems your course uses.",
      "Adding italics or quotation marks. CSE sets both the article title and Wikipedia's name in plain type.",
      "Leaving out the access date when you link the live article, whose text can still change.",
    ],
  },
  "iso-690": {
    lead: "An ISO 690 reference to Wikipedia gives the entry title, “In:” and the encyclopedia, [online], the publisher, the revision date and the date you viewed it.",
    template: "{Article title}. In: *Wikipedia, The Free Encyclopedia* [online]. Wikimedia Foundation, {Day Month Year} [viewed {Day Month Year read}]. Available from: {Permanent link}",
    compare: { first: "Article title", accessed: "Always" },
    mistakes: [
      "Treating the punctuation as fixed. The standard sets the elements and their order, and your university's version may punctuate them differently.",
      "Italicising the article title. The italics belong to the whole work, Wikipedia.",
      "Leaving English labels in a thesis written in another language. Your national version of the standard will have its own wording for “viewed” and “Available from”.",
    ],
  },
  oscola: {
    lead: "OSCOLA cites Wikipedia in a footnote: the article title in single quotation marks, Wikipedia and the date in round brackets, and the link in angle brackets.",
    template: "‘{Article title}’ (*Wikipedia*, {Day Month Year}) <{Permanent link}>.",
    compare: { first: "Article title", accessed: "Live article only" },
    mistakes: [
      "Citing Wikipedia for a point of law. Go to the case, statute or commentary the article relies on.",
      "Adding an access date after a permanent link. The fifth edition doesn't need one when the link is persistent.",
      "Using “ibid” for the next footnote. The fifth edition replaced it with short forms.",
      "Leaving off the full stop at the end of the footnote.",
    ],
  },
  bluebook: {
    lead: "A Bluebook citation to Wikipedia gives the article title in italics, the revision's date and UTC time in parentheses, and a link to that exact revision.",
    template: "*{Article title}*, Wikipedia ({Mon. Day, Year}, {HH:MM} UTC), {Permanent link}.",
    compare: { first: "Article title", accessed: "Live article only" },
    mistakes: [
      "Using “last visited” with a permanent link. A saved revision has its own date and time, so give those.",
      "Pasting the Bluepages form into a law review footnote without checking the typeface rules, which differ.",
      "Relying on Wikipedia for a contested fact or a legal proposition. Cite the underlying authority.",
    ],
  },
  bibtex: {
    lead: "To cite Wikipedia in LaTeX, add a BibTeX @misc entry to your .bib file with the article title, year, permanent link and access date, then \\cite its key.",
    mistakes: [
      "Writing the author with single braces. BibTeX then splits “Wikipedia contributors” into a first name and a surname.",
      "Pasting an address with & or % into a field your style prints as plain text. Load the url or hyperref package so LaTeX handles it.",
      "Reusing one key for two articles. Each entry needs its own; wikiqo builds the key from the title and year.",
      "Expecting the link to appear with every style. Some older .bst files ignore the url field, so check the printed reference.",
    ],
  },
  ris: {
    lead: "Import a Wikipedia article into Zotero, Mendeley or EndNote with a RIS record. Copy one below, save it as a .ris file and open it in your reference manager.",
    mistakes: [
      "Removing the spaces around the hyphen. Each line needs the tag, two spaces, a hyphen and a space.",
      "Dropping the last line. ER marks the end of the record, and an import can fail without it.",
      "Saving the file as .txt or a word-processor document. Use plain text with the .ris extension.",
      "Trusting the import blindly. Programs read some tags differently, so check the title, date and URL afterwards.",
    ],
  },
  "wiki-markup": {
    lead: "Copy a filled-in {{cite web}} template for any Wikipedia article, to use on a talk page, a sister project or another MediaWiki site.",
    mistakes: [
      "Using it as a source inside a Wikipedia article. Wikipedia can't cite itself, so cite the original source or add an ordinary wikilink.",
      "Forgetting the <ref> tags. Without them the citation prints in the middle of the sentence instead of in a footnote.",
      "Pasting it into a wiki that doesn't have the template. {{cite web}} must exist there, or it shows up as a red link.",
    ],
  },
};
