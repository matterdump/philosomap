from swaps import *
order=[A_EP,A_MK,A_SL,A_HI,A_AR,A_CO,A_RW,A_TE]
L=[]
L.append("# Philosomap: the 500 newer philosophers, checked\n")
L.append("As of December 29, 2026. This is a proposal only: nothing here has been written to the live map or to Phistomap.\n")
L.append("## Summary\n")
L.append("- **The count:** the agreed list adds up to exactly 500, with no duplicates. I found no counting slip.")
L.append("- **Proposed changes:** 48 swaps, so the total stays at 500. 32 of the cuts are people whose main work is clearly before 1990, and 16 are narrow specialists. Each addition has a one-line reason and its source.")
L.append("- **Biggest gaps found:** mainstream analytic political theory (Goodin, Barry, Larmore, Arneson, Robeyns), the free-will and consciousness debates (Kane, Mele, Levine, Rosenthal), philosophy of science (Ladyman, Craver, Lipton), two traditions with nobody at all after 1990 (Russia and Spain), and thin coverage of modern Islamic and Jewish thought and of Chinese philosophy.")
L.append("- **Key works:** 20 suggested additions to people's 'key works', from comparing each person's most-cited work in the SEP with their sheet. The biggest is Frankfurt's 'Freedom of the Will and the Concept of a Person'.")
L.append("- **How to read the list:** names marked ✂ are the ones I propose to cut. ⚑ marks people kept but whose main work is borderline pre-1990.\n")
L.append("## The agreed 500, by area\n")
L.append("This is the list as agreed before this check: the 100 already on the map, the 150 new names, the 238 kept from the longer list, the 12 added and the 6 brought back, less the 6 dropped.\n")
for a in order:
    names=sorted([x for x in final if area[x]==a], key=lambda n:n.split()[-1])
    def m(n): return n+(" ✂" if n in cuts else "")+(" ⚑" if n in borderline else "")
    L.append(f"### {a} ({len(names)})\n")
    L.append(", ".join(m(n) for n in names)+"\n")
L.append("## Proposed additions (48)\n")
L.append("Each one is paid for by a cut below. Sources are listed at the end. Where the source is 'my judgment', no ranking I read put them in, and the case rests on my own reading of the field, which you can overrule.\n")
for a in order:
    rows=[x for x in adds if x[1]==a]
    if not rows: continue
    L.append(f"### {a}\n")
    for n,_,r,s in rows: L.append(f"- **{n}:** {r}. Source: {s}.")
    L.append("")
L.append("## Proposed cuts (48)\n")
L.append("### Main work clearly before 1990 (32)\n")
L.append("These could move to the older part of the map rather than drop out. If the older part can't take them all, the ones I'd keep there first are Walzer, Gauthier, Finnis, Regan, Næss, Eco, Noddings, Shklar, Apel, Virilio, Hofstadter, Laudan, and Beauchamp with Childress.\n")
reasons_pre={"Vladimir Jankélévitch":"died 1985","Fazlur Rahman":"died 1988; Islam and Modernity is 1982","Gregory Vlastos":"died 1991; Socrates (1991) caps a career centred earlier","Arne Næss":"deep ecology dates from 1973","Tom Regan":"The Case for Animal Rights is 1983","David Gauthier":"Morals by Agreement is 1986","John Finnis":"Natural Law and Natural Rights is 1980","Michael Walzer":"Just and Unjust Wars (1977) and Spheres of Justice (1983)","Bernard Suits":"The Grasshopper is 1978","Per Martin-Löf":"type theory dates from the 1970s and 1980s","Larry Laudan":"Progress and Its Problems is 1977","Paul Virilio":"Speed and Politics is 1977","Karl-Otto Apel":"main work 1970s","Umberto Eco":"A Theory of Semiotics is 1976","Nel Noddings":"Caring is 1984","Claude Lefort":"main political writing 1970s and 1980s","Monique Wittig":"The Straight Mind essays are 1980","Sarah Kofman":"main work 1970s and 1980s; died 1994","Humberto Maturana":"autopoiesis dates from 1972","Lélia Gonzalez":"died 1994; main essays 1980s","Marcien Towa":"main work 1971","Fabien Eboussi Boulaga":"La crise du Muntu is 1977","Syed Muhammad Naquib al-Attas":"Islam and Secularism is 1978","Ifeanyi Menkiti":"Person and Community is 1984","Tom Beauchamp":"Principles of Biomedical Ethics is 1979","James Childress":"Principles of Biomedical Ethics is 1979","Langdon Winner":"Do Artifacts Have Politics? is 1980","Albert Borgmann":"Technology and the Character of Contemporary Life is 1984","Duncan Kennedy":"critical legal studies peaked in the 1970s and 1980s","Douglas Hofstadter":"Gödel, Escher, Bach is 1979","Judith Shklar":"died 1992; Ordinary Vices is 1984","Barry Stroud":"The Significance of Philosophical Scepticism is 1984"}
for n in pre1990: L.append(f"- **{n}:** {reasons_pre[n]}.")
L.append("\n### Narrow specialists (16)\n")
L.append("All are good philosophers, but each is less likely than the additions to be talked about by philosophers in fifty years. This is my judgment, weighed against the additions.\n")
L.append(", ".join(weak)+".\n")
L.append("### Kept, but borderline before 1990 (12)\n")
L.append("I'd keep these in the 500, because a large part of their influence is after 1990. You may want to move some to the older part.\n")
L.append(", ".join(borderline)+".\n")
L.append("## Gaps by tradition\n")
L.append("- **Korea:** no post-1990 Korean philosopher made a strong case. This gap stays open.")
L.append("- **Japan:** thin. I looked at Kimura Bin, Ōhashi Ryōsuke and Yuasa Yasuo, and none was strong enough. Karatani and Azuma are already in.")
L.append("- **Russia:** nobody before this check. I added Bibikhin. I looked at Dugin and left him out.")
L.append("- **Spain:** nobody before this check. I added Cortina.")
L.append("- **Islamic and Jewish thought:** I added Hallaq, Shahab Ahmed, Halbertal and Wolfson.")
L.append("- **Chinese philosophy:** I added Chen Lai, Ivanhoe, Hansen and Wong.")
L.append("- **Africana and Indigenous:** I added Eze, Paul C. Taylor and Linda Tuhiwai Smith.\n")
L.append("## A side note for the older part of the map\n")
L.append("The SEP counts show some major figures whose main work is before 1990 but who aren't on the map at all: Gilbert Harman (15th most-cited in the SEP), Jonathan Bennett (47th), Sydney Shoemaker (91st), Anthony Kenny, Richard Jeffrey (The Logic of Decision is 69th among works), Paul Benacerraf (two works in the top 279), Herbert Simon and Ernest Nagel. Two from outside the analytic tradition are María Zambrano and Merab Mamardashvili. These belong in the older part, not the 500.\n")

L.append("## Near misses for the 500\n")
L.append("These came close, and could stand in for any addition you don't like: William Lycan (74th in the SEP, though much of his work is before 1990), John Burgess (99th, philosophy of mathematics), William Bechtel and Michael Weisberg (philosophy of science, each with a work in the SEP's top 279), Brad Hooker (rule consequentialism) and David Brink (moral realism, though his main book is 1989).\n")
L.append("## Key works: proposed additions to the sheets\n")
L.append("I compared each person's most-cited work in the SEP with the 'key works' on their sheet in the live map, across the whole map and not only the 500. Everyone else I checked already lists their most-cited work. One stretch of the sheets, roughly Marion to Meillassoux, I didn't read.\n")
kw=[("Harry Frankfurt","Freedom of the Will and the Concept of a Person (1971)","the biggest omission: 69th among all works in the SEP"),
("Martha Nussbaum","Frontiers of Justice (2006)","her most-cited work in the SEP"),
("John Searle","Intentionality (1983)","his most-cited work in the SEP"),
("Philip Kitcher","The Advancement of Science (1993)","his most-cited work in the SEP"),
("Robert Stalnaker","A Theory of Conditionals (1968)","his most-cited work in the SEP"),
("Elizabeth Anderson","What Is the Point of Equality? (1999)","her most-cited work in the SEP"),
("Jonathan Schaffer","On What Grounds What (2009)","now only the 'start here' pick; it belongs in the key works too"),
("Terence Horgan","The Intentionality of Phenomenology and the Phenomenology of Intentionality (2002, with John Tienson)","his most-cited work in the SEP"),
("Ernest Sosa","Knowledge in Perspective (1991)","his most-cited work in the SEP"),
("Gideon Rosen","Metaphysical Dependence: Grounding and Reduction (2010)","his most-cited work in the SEP"),
("Amartya Sen","Inequality Reexamined (1992), or Equality of What? (1979)","his most-cited works in the SEP"),
("J. David Velleman","The Possibility of Practical Reason (2000)","his most-cited work in the SEP"),
("Shaun Nichols","Sentimental Rules (2004)","his most-cited work in the SEP"),
("Scott Soames","Beyond Rigidity (2002), or Direct Reference, Propositional Attitudes, and Semantic Content (1987)","his most-cited works in the SEP"),
("Michael Friedman","Kant and the Exact Sciences (1992)","his most-cited work in the SEP"),
("Paul Churchland","Eliminative Materialism and the Propositional Attitudes (1981)","in the SEP's top 279 works"),
("Galen Strawson","Mental Reality (1994)","his most-cited work in the SEP"),
("Johan van Benthem","The Logic of Time (1983)","a minor change"),
("Hartry Field","Realism, Mathematics and Modality (1989)","a minor change; in the SEP's top 279 works"),
("Nicholas Wolterstorff","Works and Worlds of Art (1980)","a minor change")]
for n,w,r in kw: L.append(f"- **{n}:** add {w}. Why: {r}.")
L.append("")
L.append("From the SEP's list of the 279 most-cited works, these second works are worth checking on the sheets of people already on the map. I didn't confirm each sheet line by line, so treat them as things to check, not as gaps found: Lewis, Counterfactuals and Convention; Quine, Two Dogmas of Empiricism; Kripke, Wittgenstein on Rules and Private Language; Rawls, Justice as Fairness and The Law of Peoples; Williamson, The Philosophy of Philosophy; Nussbaum, Women and Human Development; Searle, Speech Acts; Stalnaker, Inquiry; Fodor, The Language of Thought; Dennett, The Intentional Stance; Field, Science Without Numbers; Korsgaard, Self-Constitution; Sider, Writing the Book of the World; Schaffer, Monism: The Priority of the Whole; Armstrong, Truth and Truthmakers; Clark and Chalmers, The Extended Mind; P. F. Strawson, Freedom and Resentment. Christian List is among the 12 added names, and his sheet should lead with Group Agency (2011, with Pettit), which is 165th.\n")
L.append("## Sources\n")
L.append("- SEP Most-Cited 2026, by Victor Li Wentao (updated November 2026): the 446 most-cited philosophers born since 1900 and the 279 most-cited works since 1900, counted across 1,872 SEP entries. https://victorliwentao.github.io/sep-most-cited/")
L.append("- Eric Schwitzgebel's lists of the most-cited philosophers and works in the SEP (2024 and 2025), which the site above updates.")
L.append("- Leiter Reports, Google Scholar citation lists for 2025: moral and political philosophy, philosophy of mind, philosophy of science, and philosophers working in several areas.")
L.append("- Stanford Encyclopedia of Philosophy entries: Contemporary Africana Philosophy, Latin American Philosophy, and the Kyoto School.")
L.append("- Prospect magazine's 2020 list of top thinkers, as reported by Daily Nous.")
L.append("- The live Philosomap, for who is already on the map and what each sheet lists as key works.\n")
L.append("Citation counts and ranks are from those pages as I read them in December 2026. Reasons for additions marked 'my judgment', and the dates in the cut reasons, are from memory and haven't been checked against a source.")
open('/tmp/p500/doc.md','w').write("\n".join(L))
