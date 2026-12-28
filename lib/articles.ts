/**
 * The how-to articles under /guides: the questions people have around citing
 * Wikipedia, as opposed to the style-by-style rules in lib/formats.ts.
 *
 * As with the format guides, facts here are backed by the entries in `sources`;
 * keep the two in step when editing. What's said about individual styles must
 * match lib/citation.ts, which is what the generator actually produces.
 */

import { ARTICLES_PUBLISHED } from "@/lib/site";

export type ArticleSection = {
  heading: string;
  paragraphs?: string[];
  /** A numbered procedure, shown after the paragraphs. */
  steps?: string[];
  points?: string[];
  /** Worked references; `*asterisks*` are italics. */
  examples?: { label: string; text: string }[];
  /** Shows the table of in-text forms, built from buildCitations(). */
  inTextTable?: boolean;
};

export type Article = {
  slug: string;
  /** ISO date, for articles added after the first batch. */
  published?: string;
  /** The page heading. */
  title: string;
  /** Shorter title for cards and links. */
  shortTitle: string;
  /** Meta description, and the line on cards. */
  description: string;
  /** The answer in a sentence or two, shown first. */
  answer: string;
  sections: ArticleSection[];
  sources: { label: string; url: string }[];
  /** Slugs of other articles to link to. */
  related: string[];
};

export const ARTICLES: Article[] = [
  {
    slug: "can-you-cite-wikipedia",
    title: "Can you cite Wikipedia?",
    shortTitle: "Can you cite Wikipedia?",
    description:
      "Whether you can cite Wikipedia in a paper, what Wikipedia itself says about it, how accurate it is, and when citing it is the right thing to do.",
    answer:
      "Usually not in academic work, and Wikipedia itself agrees. Use it to get your bearings, then cite the sources it points to. But if you quoted or paraphrased Wikipedia and didn't go further, you must cite it, because leaving it out is plagiarism.",
    sections: [
      {
        heading: "What Wikipedia says about citing Wikipedia",
        paragraphs: [
          "Wikipedia's own advice page on the subject is blunt: “you probably shouldn't be citing Wikipedia”. Its page on academic use says that “any encyclopedia is a starting point for research, not an ending point”, and suggests using an encyclopedia for orientation, then moving on to books and articles, which are the works to cite.",
          "Wikipedia applies the same rule to itself. Its verifiability policy treats Wikipedia as a user-generated source, so one article can't be used as the source for a claim in another. The one exception is an article in which Wikipedia itself is the subject.",
        ],
      },
      {
        heading: "Why teachers object",
        paragraphs: [
          "The objection is less about accuracy than about what kind of source Wikipedia is. An encyclopedia is a tertiary source: it summarises what others have established. A research paper is supposed to rest on the evidence itself, or on the scholars who analysed it.",
          "There is also the problem of stability. Anyone can edit an article, so what you read may have changed by the time your reader looks. A permanent link solves that part, but it doesn't change the fact that no named, accountable author stands behind the text.",
        ],
      },
      {
        heading: "Is Wikipedia accurate?",
        paragraphs: [
          "Often more than its reputation suggests. In 2005 Nature had experts review 42 pairs of science entries from Wikipedia and Encyclopaedia Britannica without telling them which was which. They found 162 errors, omissions or misleading statements in Wikipedia and 123 in Britannica, and eight serious errors, four in each.",
          "That study is two decades old, covered only science topics and was disputed by Britannica, so it doesn't settle much. Wikipedia's own pages warn that quality varies from article to article, depending on who edited it and what sources they used. A well-watched article on a major topic is a different thing from a neglected one.",
        ],
      },
      {
        heading: "When citing Wikipedia is the right call",
        points: [
          "Your instructor or publisher allows it. Their rule beats any general advice, so ask if the assignment doesn't say.",
          "You are writing about Wikipedia itself, such as how an article on a topic changed over time.",
          "You are using its wording or summary in your work and haven't checked anything further. Citing what you actually read is the honest option.",
          "The writing is informal or the fact is uncontroversial background, and the context doesn't call for a scholarly source.",
        ],
      },
      {
        heading: "If you do cite it",
        steps: [
          "Check the claim against another source, since any editor can change an article.",
          "See whether the article gives a source for it. If it does, read that source and cite it instead.",
          "If you still need to cite Wikipedia, point to the exact revision you read with a permanent link, in the format you were asked for.",
        ],
      },
    ],
    sources: [
      { label: "Wikipedia: Citing Wikipedia", url: "https://en.wikipedia.org/wiki/Wikipedia:Citing_Wikipedia" },
      { label: "Wikipedia: Academic use", url: "https://en.wikipedia.org/wiki/Wikipedia:Academic_use" },
      { label: "Wikipedia: Verifiability", url: "https://en.wikipedia.org/wiki/Wikipedia:Verifiability" },
      { label: "Wikipedia: Wikipedia is not a reliable source", url: "https://en.wikipedia.org/wiki/Wikipedia:Wikipedia_is_not_a_reliable_source" },
      { label: "Giles J. Internet encyclopaedias go head to head. Nature 2005;438:900–901", url: "https://doi.org/10.1038/438900a" },
      { label: "The Signpost: report on the Nature study, December 2005", url: "https://en.wikipedia.org/wiki/Wikipedia:Wikipedia_Signpost/2005-12-19/Nature_study" },
    ],
    related: ["find-sources-behind-wikipedia", "wikipedia-permanent-link"],
  },
  {
    slug: "find-sources-behind-wikipedia",
    title: "How to find and cite the sources behind a Wikipedia article",
    shortTitle: "Find the sources behind an article",
    description:
      "How to trace a claim from a Wikipedia article to its original source, check that the source really says it, and spot facts that started on Wikipedia.",
    answer:
      "Click the footnote number after the claim, open the source it leads to, and read it for yourself. If it supports the claim, cite that source in your paper rather than Wikipedia. If you can't check it, don't present it as something you read.",
    sections: [
      {
        heading: "Four steps from a claim to a source",
        steps: [
          "Find the footnote. Most claims in a Wikipedia article end in a small bracketed number. Click it to jump to the entry in the References section. A claim with no number, or with a [citation needed] tag, has no source you can follow.",
          "Open the source. Follow the link, or take the title and author to your library catalogue or Google Scholar. Many references to books and journal articles have no free link, but your library may have them.",
          "Read the relevant part. Check that the source says what the article says it does, and note the page number. Summaries can drift from the original, and Wikipedia's advice page warns that even an article based on a peer-reviewed paper may have diverged from it.",
          "Cite it directly. Your citation goes to the book or article you read, in your usual format. Wikipedia doesn't need a mention, because it only helped you find the source, as a library catalogue would.",
        ],
      },
      {
        heading: "If you can't get hold of the source",
        paragraphs: [
          "Don't cite a work you haven't read as though you had. Copying a reference out of Wikipedia means vouching for something you haven't seen, and you inherit any mistake in it.",
          "You have two honest choices. Find another source you can read that makes the same point, or cite Wikipedia itself, with a permanent link. Styles such as APA also have a form for a source you know only through another work, cited “as cited in”, which is meant for exactly this situation.",
        ],
      },
      {
        heading: "Check that the source didn't get it from Wikipedia",
        paragraphs: [
          "A footnote is not always independent support. Sometimes a false statement is added to Wikipedia, a journalist or author repeats it, and that publication is then cited in the article as proof. Wikipedia calls this citogenesis, a term from a 2011 xkcd comic, and keeps a list of known cases.",
          "In February 2009 an anonymous editor of German Wikipedia added a joke claim that Berlin's Karl-Marx-Allee was nicknamed “Stalin's bathroom”. Several publications repeated it, and when the editor tried to take it back, others restored it, citing those publications. A journalist later wrote an article taking credit for the edit.",
          "In another case the Irish footballer Terry Phelan was given the nickname “The Scuttler”. A book about Eric Cantona repeated it, and the nickname returned to Wikipedia with that book as its source. In 2024 one of the two cousins who invented it owned up.",
        ],
      },
      {
        heading: "How to spot a circular source",
        points: [
          "Compare dates. If the claim was on Wikipedia before the source was published, be suspicious. WikiBlame, linked from an article's history page as “Find addition/removal”, shows when a piece of text was added.",
          "Look for an older source. A fact that was true before Wikipedia existed should have a paper trail that predates it.",
          "Watch for identical wording. A source that repeats an article's sentence closely may have copied it.",
          "Be wary of colourful details that appear in one place and then everywhere, such as nicknames, quotations and “little-known facts”.",
        ],
      },
    ],
    sources: [
      { label: "Wikipedia: Citing Wikipedia", url: "https://en.wikipedia.org/wiki/Wikipedia:Citing_Wikipedia" },
      { label: "Wikipedia: Academic use", url: "https://en.wikipedia.org/wiki/Wikipedia:Academic_use" },
      { label: "Wikipedia: List of citogenesis incidents", url: "https://en.wikipedia.org/wiki/Wikipedia:List_of_citogenesis_incidents" },
      { label: "xkcd 978: Citogenesis", url: "https://xkcd.com/978/" },
      { label: "Wikipedia: Help:Page history", url: "https://en.wikipedia.org/wiki/Help:Page_history" },
    ],
    related: ["can-you-cite-wikipedia", "wikipedia-citation-author-and-date"],
  },
  {
    slug: "wikipedia-citation-author-and-date",
    title: "Who is the author of a Wikipedia article, and which date do you use?",
    shortTitle: "The author and date of an article",
    description:
      "What to put for the author and date when you cite Wikipedia: why no individual is named, where to find the revision date, and which styles want an access date.",
    answer:
      "There is no individual author. Depending on the style, the article title, “Wikipedia” or “Wikipedia contributors” goes in the author position. The date is when the revision you read was saved, not when the article was created.",
    sections: [
      {
        heading: "Why you don't name an author",
        paragraphs: [
          "Articles are written by many people over many years, and anyone may change them. Wikipedia's advice is not to credit individual authors in a citation. The page history wouldn't help much in any case, since it lists usernames, temporary account names or IP addresses rather than real names.",
          "Each style solves the problem its own way:",
        ],
        points: [
          "The article title comes first in APA, MLA, AMA, IEEE, ACS, CSE, ISO 690, OSCOLA and the Bluebook.",
          "“Wikipedia” comes first in Chicago.",
          "“Wikipedia contributors” is the author in Harvard, ASA, Vancouver, BibTeX and RIS.",
        ],
      },
      {
        heading: "The publication date is the revision date",
        paragraphs: [
          "Every saved edit is a separate revision with its own timestamp, and that timestamp is the article's publication date for citation purposes. The date the article was first created doesn't matter, because the text you read may have been written years later. Today's date doesn't work either, unless someone edited the article today.",
          "On the live article, the date of the latest revision is at the bottom of the page, after “This page was last edited on”. For an older version, it's the date you clicked in the page history. wikiqo reads it directly from Wikipedia.",
          "Wikipedia shows history times in UTC by default, while registered users can set their own time offset. A revision saved around midnight can therefore show as a different day depending on who is looking, so wikiqo always uses UTC.",
        ],
      },
      {
        heading: "When you need an access date",
        paragraphs: [
          "The access date is the day you read the article. Whether you need one depends on the style, and sometimes on whether you use a permanent link, since a link that can't change makes the date unnecessary.",
        ],
        points: [
          "Always: MLA, Harvard, ASA, IEEE, ACS, AMA, Vancouver and ISO 690.",
          "Only when citing the live article: APA, CSE, OSCOLA and the Bluebook, which writes it as “last visited”.",
          "Not at all: Chicago, which uses the date and time of the revision.",
        ],
      },
      {
        heading: "If you really need to know who wrote something",
        paragraphs: [
          "You may want to know who wrote a passage, for instance if you're studying the article itself. Wikipedia's history page offers tools for this. XTools sorts the history by editor and counts their edits, WikiBlame finds the edit that added a piece of text, and Who Wrote That highlights each editor's contributions on the page.",
        ],
      },
    ],
    sources: [
      { label: "Wikipedia: Citing Wikipedia", url: "https://en.wikipedia.org/wiki/Wikipedia:Citing_Wikipedia" },
      { label: "Wikipedia: Help:Page history", url: "https://en.wikipedia.org/wiki/Help:Page_history" },
      { label: "APA Style: Wikipedia entry references", url: "https://apastyle.apa.org/style-grammar-guidelines/references/examples/wikipedia-references" },
      { label: "XTools: authorship of an article", url: "https://xtools.wmcloud.org/authorship/en.wikipedia.org/Moon" },
    ],
    related: ["wikipedia-permanent-link", "wikipedia-in-text-citation"],
  },
  {
    slug: "wikipedia-permanent-link",
    title: "How to get a permanent link to a Wikipedia article",
    shortTitle: "Get a permanent link",
    description:
      "How to find the permanent link to a Wikipedia article or an old revision, what the oldid in the address means, and what a permanent link doesn't freeze.",
    answer:
      "Open the article's Tools menu and choose “Permanent link”. The address changes to one ending in oldid= and a revision number, and that address always opens the version you read. wikiqo adds this link to your citation by default.",
    sections: [
      {
        heading: "Why it matters",
        paragraphs: [
          "An ordinary Wikipedia address shows the latest version, so the text behind your citation can change after you cite it. Wikipedia's advice page says to cite the exact date, time and version you used, and a permanent link ties your reference to that version. APA's guidance for Wikipedia entries likewise asks you to cite an archived version, so that readers can find the text you used.",
        ],
      },
      {
        heading: "For the version you're reading now",
        steps: [
          "Open the article on Wikipedia.",
          "Open the Tools menu.",
          "Choose “Permanent link”.",
          "Copy the address from your browser's address bar.",
        ],
      },
      {
        heading: "For an older version",
        steps: [
          "Click “View history” at the top of the article.",
          "Find the revision you read. The list runs from newest to oldest.",
          "Click the date and time of that revision.",
          "Copy the address from your browser's address bar.",
        ],
        paragraphs: [
          "Use this if you read the article a while ago and it has been edited since. Pick the last revision saved before you read it.",
        ],
      },
      {
        heading: "Reading the address",
        paragraphs: [
          "A permanent link looks like https://en.wikipedia.org/w/index.php?title=Moon&oldid=1266356498. The title is the article, and oldid is the number of that revision. The number alone identifies the revision, and it doesn't change when the article is edited later.",
          "You can paste a permanent link into wikiqo. It will cite that revision, with its own date, rather than the latest one.",
        ],
      },
      {
        heading: "What a permanent link doesn't freeze",
        paragraphs: [
          "Wikipedia notes that “only the main text is guaranteed to be retained”. The page is rebuilt from the old text using today's templates and files, which has a few effects:",
        ],
        points: [
          "Images can change, and an image deleted since will show as a red link.",
          "Infoboxes and other content pulled in from templates may update.",
          "The layout may differ from what you saw.",
        ],
      },
      {
        heading: "When the text itself matters",
        paragraphs: [
          "For most citations, the article's text is what matters, so a permanent link is enough. If you're citing something in an infobox or an image, save a PDF or screenshot of what you saw, and say so if your style asks for it.",
        ],
      },
    ],
    sources: [
      { label: "Wikipedia: Help:Permanent link", url: "https://en.wikipedia.org/wiki/Help:Permanent_link" },
      { label: "Wikipedia: Help:Page history", url: "https://en.wikipedia.org/wiki/Help:Page_history" },
      { label: "Wikipedia: Citing Wikipedia", url: "https://en.wikipedia.org/wiki/Wikipedia:Citing_Wikipedia" },
      { label: "APA Style: Wikipedia entry references", url: "https://apastyle.apa.org/style-grammar-guidelines/references/examples/wikipedia-references" },
    ],
    related: ["wikipedia-citation-author-and-date", "can-you-cite-wikipedia"],
  },
  {
    slug: "wikipedia-in-text-citation",
    title: "How to cite Wikipedia in text, in every style",
    shortTitle: "In-text citations for Wikipedia",
    description:
      "In-text citation examples for Wikipedia in APA, MLA, Chicago, Harvard, IEEE and other styles, side by side, with notes on numbers, footnotes and page numbers.",
    answer:
      "In author–date styles, use the article title or “Wikipedia contributors” and the year, as in (“Moon,” 2024) in APA. In numbered styles, use the number the source has in your list. In footnote styles, the citation goes in a note.",
    sections: [
      {
        heading: "In-text citations side by side",
        paragraphs: [
          "These are the forms wikiqo gives for the article “Moon”, using a revision from 2024. The year is the year of the revision you cite. Each style's guide has the full reference.",
        ],
        inTextTable: true,
      },
      {
        heading: "Styles without an in-text form",
        points: [
          "OSCOLA cites in footnotes, so the whole citation goes in a numbered footnote.",
          "The Bluebook gives the full citation in a footnote in law reviews, and in the text of court documents and legal memoranda.",
          "ISO 690 allows name and date, numbers or running notes, so the form depends on the house style built on it.",
        ],
      },
      {
        heading: "Common questions",
        points: [
          "Wikipedia articles have no page numbers, so leave them out. If you quote, the section heading can help a reader find the passage, where your style allows it.",
          "In numbered styles, the number shown is only an example. Use the source's position in your own reference list.",
          "Each Wikipedia article is a separate source. Two articles get two entries in your list, not one entry for Wikipedia.",
          "In styles that use “Wikipedia contributors”, two articles from the same year are told apart by adding a letter to the year, as with any author: 2024a, 2024b.",
          "Long titles can be shortened in MLA, as long as the shortened form starts with the word your works-cited entry is alphabetised under.",
        ],
      },
    ],
    sources: [
      { label: "Wikipedia: Citing Wikipedia", url: "https://en.wikipedia.org/wiki/Wikipedia:Citing_Wikipedia" },
      { label: "APA Style: Wikipedia entry references", url: "https://apastyle.apa.org/style-grammar-guidelines/references/examples/wikipedia-references" },
      { label: "MLA Style Center", url: "https://style.mla.org/" },
      { label: "Oxford Law Faculty: OSCOLA", url: "https://www.law.ox.ac.uk/oscola" },
    ],
    related: ["wikipedia-citation-author-and-date", "wikipedia-permanent-link"],
  },
  {
    slug: "cite-image-from-wikipedia",
    published: "2026-12-28",
    title: "How to cite an image from Wikipedia",
    shortTitle: "Cite an image from Wikipedia",
    description:
      "How to cite a picture you found on Wikipedia: find its creator and licence, write the reference in APA or MLA, and add the credit line the licence asks for.",
    answer:
      "Cite the image's own page, usually on Wikimedia Commons, and not the article you saw it in. Name the person who made the image. If you reproduce it, you will usually also need a credit line with the creator and the licence.",
    sections: [
      {
        heading: "Find out who made the image",
        steps: [
          "Click the image in the article, then open its details page. Most images live on Wikimedia Commons, at an address starting commons.wikimedia.org/wiki/File:.",
          "Read the description there. It lists the author, the date, the source and the licence.",
          "Check that the author is the creator. The person who uploaded a file may not be the one who made it, and the creator is the one to credit.",
          "Copy the address of that page. A link to the bare image file doesn't show the author or licence.",
        ],
      },
      {
        heading: "An example in APA and MLA",
        paragraphs: [
          "The photograph of the full moon at commons.wikimedia.org/wiki/File:FullMoon2010.jpg was taken by Gregory H. Revera on 22 October 2010 and is licensed CC BY-SA 3.0. These references follow each style's general pattern for an image found online, with Wikimedia Commons as the website.",
        ],
        examples: [
          { label: "APA, 7th edition", text: "Revera, G. H. (2010). *FullMoon2010* [Photograph]. Wikimedia Commons. https://commons.wikimedia.org/wiki/File:FullMoon2010.jpg" },
          { label: "MLA, 9th edition", text: "Revera, Gregory H. *FullMoon2010*. 2010. *Wikimedia Commons*, commons.wikimedia.org/wiki/File:FullMoon2010.jpg." },
        ],
      },
      {
        heading: "A citation is not the same as a credit line",
        paragraphs: [
          "A reference tells readers where the image came from. A licence sets the conditions for reusing it. If you only discuss an image, the reference is enough. If you put it in your essay, slides or website, you need to meet the licence as well.",
          "Many images on Commons use a Creative Commons licence that requires credit. Put the credit next to the image, with the creator, the source and the licence, and link the licence if you can. If the author has said how they want to be credited, use their wording.",
        ],
        examples: [{ label: "Credit line", text: "Gregory H. Revera / Wikimedia Commons / CC BY-SA 3.0" }],
      },
      {
        heading: "Things to check before you reuse it",
        points: [
          "Public domain images don't require credit, but Commons recommends giving it, and your teacher will still expect a source.",
          "Some licences require you to share a modified version under a similar licence. Check this before you crop, recolour or combine images.",
          "Not every image on Wikipedia is free. Some, such as logos and film posters, are hosted on Wikipedia itself under fair-use rules that may not cover your use.",
          "If the author gives only a username, credit the username.",
        ],
      },
    ],
    sources: [
      { label: "Wikimedia Commons: Reusing content outside Wikimedia", url: "https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia" },
      { label: "Wikimedia Commons: Credit line", url: "https://commons.wikimedia.org/wiki/Commons:Credit_line" },
      { label: "University of Washington Libraries: citing images", url: "https://guides.lib.uw.edu/newimages/cite" },
      { label: "Wikipedia: Non-free content", url: "https://en.wikipedia.org/wiki/Wikipedia:Non-free_content" },
      { label: "The example image, by Gregory H. Revera", url: "https://commons.wikimedia.org/wiki/File:FullMoon2010.jpg" },
    ],
    related: ["wikipedia-permanent-link", "find-sources-behind-wikipedia"],
  },
  {
    slug: "cite-wikipedia-in-another-language",
    published: "2026-12-28",
    title: "How to cite a Wikipedia article in another language",
    shortTitle: "Cite another language edition",
    description:
      "How to cite German, French, Spanish or any other Wikipedia: which title and link to use, when to add a translation, and what to do with quotations.",
    answer:
      "Cite the edition you actually read, with its own title and its own address, such as de.wikipedia.org. Add an English translation of the title in square brackets if your style asks for one. Don't swap in the English article, which is a different text.",
    sections: [
      {
        heading: "Each language is a separate source",
        paragraphs: [
          "The German article on the Moon is not a translation of the English one. Each language edition is its own wiki, with its own article, page history and revision numbers, and a topic may be covered in one language and missing from another.",
          "That is why a citation has to match what you read. If you took a fact from the German article and cite the English one, your reader may not find it there. The languages menu at the top of an article takes you to its counterparts, but each is a new source to cite.",
        ],
      },
      {
        heading: "An example from German Wikipedia",
        paragraphs: [
          "This is the German article “Mond” (Moon), in the revision saved on 15 November 2024. APA puts a translation of the title in square brackets after the original, and doesn't italicise it.",
        ],
        examples: [
          { label: "APA, 7th edition", text: "Mond [Moon]. (2024, November 15). In *Wikipedia*. https://de.wikipedia.org/w/index.php?title=Mond&oldid=250376565" },
        ],
      },
      {
        heading: "How to do it",
        steps: [
          "Copy the link from the edition you read. The letters before .wikipedia.org are the language code.",
          "Paste it into wikiqo. The citation keeps that edition's title, date and address.",
          "Add the translated title yourself if your style wants one. wikiqo doesn't translate titles.",
          "For a title in another script, such as Japanese or Arabic, check whether your style wants it written in Latin letters. APA does, followed by the translation in brackets.",
        ],
      },
      {
        heading: "If you quote or translate the text",
        points: [
          "Say whose translation it is. In MLA, for example, you can give the original wording as well and add “my trans.” in the parentheses.",
          "Your browser's automatic translation is not the source. Cite the original article, and check an important passage with someone who reads the language.",
          "Some Wikipedia articles began as translations of another edition. Look for a note about this in the page history or on the talk page, and follow the footnotes to the original sources.",
        ],
      },
    ],
    sources: [
      { label: "Wikipedia: Help:Interlanguage links", url: "https://en.wikipedia.org/wiki/Help:Interlanguage_links" },
      { label: "APA Style blog: citing works written in another language", url: "https://apastyle.apa.org/blog/citing-works-written-another-language" },
      { label: "APA Style blog: transliterated titles in references", url: "https://apastyle.apa.org/blog/transliterated-titles-references" },
      { label: "Seneca Polytechnic Library: translations in MLA", url: "https://library.senecapolytechnic.ca/mla/translations" },
      { label: "The example article, on German Wikipedia", url: "https://de.wikipedia.org/w/index.php?title=Mond&oldid=250376565" },
    ],
    related: ["wikipedia-permanent-link", "wikipedia-citation-author-and-date"],
  },
];

const BY_SLUG = new Map(ARTICLES.map((a) => [a.slug, a]));

export const publishedOn = (article: Article) => article.published ?? ARTICLES_PUBLISHED;

/** When the newest article went up, which is when the /guides index last changed. */
export const LATEST_ARTICLE = ARTICLES.map(publishedOn).sort().at(-1)!;

export function getArticle(slug: string): Article | undefined {
  return BY_SLUG.get(slug);
}
