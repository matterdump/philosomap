"""The periods of each stream, and of a few schools inside the opened ones. build.py puts them into the map.

They show only while a stream is open: as lighter and darker bands across it, and as tabs beside the dates.

One line per period, oldest first:
  (name, first year, last year, how the dates are written, text, where the division comes from)

- The two years are only where the band is drawn. BCE is a minus. They can differ by a few years from the written dates, so that somebody
  who stands right on the line is on the side where historians put them. People stand at the height of their work, not at their birth.
- A gap between two periods is fine, and so is a stream or a school with none. Leave one out rather than force it (see README.md).
- Sources: 's:' is an entry in the Stanford Encyclopedia, 'i:' one in the Internet Encyclopedia. Those are linked in the box.
  Anything else is only a note for whoever works on this.
"""
S={
'china':[
 ('The Hundred Schools',-600,-221,'before 221 BCE','While the old kingdoms were at war, teachers went from court to court with rival answers. Confucians, Mohists, Daoists and Legalists all grew up in the same quarrel.',['i:chinese-philosophy-overview-of-history:Chinese philosophy']),
 ('Qin and Han',-221,220,'221 BCE to 220 CE','One empire at last, and it wanted one teaching. Dong Zhongshu gave it a Confucian one, and Wang Chong made fun of the omens that came with it.',['i:chinese-philosophy-overview-of-history:Chinese philosophy']),
 ('Dark Learning',220,589,'220 to 589','The Han fell, and people went back to Laozi and Zhuangzi to ask what lies beneath everything. The Chinese name, Xuanxue, means learning about the dark or the profound. Buddhism was arriving at the same time.',['s:neo-daoism:Neo-Daoism']),
 ('Sui and Tang',589,960,'589 to 960','The great age of Buddhism in China, with most of its own schools. Han Yu stood up for Confucius almost alone. The last fifty years of it were a time of short-lived kingdoms.',['i:chinese-philosophy-overview-of-history:Chinese philosophy']),
 ('Song to Ming',960,1644,'960 to 1644','Confucians rebuilt their tradition so that it could answer the Buddhists. Zhu Xi looked for principle in things, and Wang Yangming in the mind. Westerners call it Neo-Confucianism.',['s:song-ming-confucianism:Song–Ming Confucianism']),
 ('Qing',1644,1911,'1644 to 1911','After the Ming fell to the Manchus, scholars blamed too much talk about the mind. They went back to old texts, evidence and practical life. At the end came the shock of the West.',['s:qing-philosophy:Qing philosophy']),
 ('Modern China',1911,1990,'since 1911','No more emperors. Some wanted science and democracy instead of Confucius, and some rebuilt him with help from Kant and Hegel. After 1949 many of those worked in Hong Kong and Taiwan.',['s:confucianism-modern:Modern Confucianism'])],
'buddhism':[
 ('Early Buddhism',-600,-100,'5th to 2nd century BCE','The Buddha’s own teaching, and the first centuries of arguing over it. Most of his followers from this time have left no name.',['s:buddha:the Buddha']),
 ('The first millennium',-100,1000,'c. 100 BCE to 1000 CE','The great age of argument in India. The Mahāyāna grew up, and Madhyamaka, Yogācāra and the logicians each said what they thought emptiness, mind and proof were. China, Korea and Japan took it from there.',['Jan Westerhoff, The Golden Age of Indian Buddhist Philosophy in the First Millennium CE (2018)']),
 ('After India',1000,1850,'c. 1000 to 1850','By about 1200 Buddhism had faded from most of India. It lived on in Tibet, Sri Lanka and East Asia, and some of its most original thinkers, like Dōgen and Tsongkhapa, worked there.',['Wikipedia, History of Buddhism, for the end in India']),
 ('Modern Buddhism',1850,1990,'since about 1850','Buddhists met empires, missionaries and science. Some answered with reform, some with Western philosophy, and Zen went round the world. There’s no agreed way to divide Buddhist history, and other maps would draw all of these lines elsewhere.',['Wikipedia, History of Buddhism, on Buddhist modernism'])],
'india':[
 ('Upanishads and wanderers',-600,-200,'before about 200 BCE','The Upanishads asked what the self is. Wandering teachers who had left home, like Mahāvīra, the Buddha and Gosāla, turned their backs on the Vedas and asked it too. Nearly every date here is disputed.',['Wikipedia, Śramaṇa']),
 ('The age of the sūtras',-200,480,'c. 200 BCE to 480 CE','Each school put its teaching into short lines that students could learn by heart. Then others explained them, and the arguments began.',['Oxford Handbook of Indian Philosophy, ed. Ganeri (2017), part 2, which begins at 100 CE']),
 ('The age of dialogue',480,800,'480 to 800','It starts with the Buddhist logician Dignāga. Brahmins, Buddhists and Jains argued in one language, Sanskrit, by shared rules, and read each other closely.',['Oxford Handbook of Indian Philosophy, ed. Ganeri (2017), part 3']),
 ('The age of disquiet',800,1300,'800 to 1300','Sharper doubts about whether we can know anything, and a harder look at God, the self and love. Udayana, Abhinavagupta and Rāmānuja belong here.',['Oxford Handbook of Indian Philosophy, ed. Ganeri (2017), part 4']),
 ('From Gaṅgeśa',1300,1460,'1300 to 1460','Gaṅgeśa wrote one book on how we know, and made the language of logic so exact that every school borrowed it.',['Oxford Handbook of Indian Philosophy, ed. Ganeri (2017), part 5']),
 ('Early modern India',1460,1757,'1460 to 1757','Raghunātha asked his readers to think for themselves, even against the settled view. Meanwhile poets sang that God didn’t care about caste, and a Mughal prince had the Upanishads translated.',['s:early-modern-india:Early modern India']),
 ('Under the British',1757,1947,'1757 to 1947','Philosophers wrote in English as well as Sanskrit, and freedom was the question behind the others. The handbook these divisions come from starts this one in 1857.',['Oxford Handbook of Indian Philosophy, ed. Ganeri (2017), part 7']),
 ('Independent India',1947,1990,'since 1947','Mohanty, Daya Krishna and Matilal brought classical Indian philosophy into conversation with phenomenology and logic.',['Our own label'])],
'islam':[
 ('The classical period',700,1050,'8th to 11th century','Baghdad had the Greeks translated, and philosophers and theologians took different sides about them. It ends with Avicenna, whom everybody after him had to answer.',['s:arabic-islamic-greek:Greek sources in Arabic and Islamic philosophy']),
 ('After Avicenna',1050,1500,'c. 1050 to 1500','Theology and philosophy grew into each other in the East, and Averroes defended Aristotle in Spain. People used to call this a decline, but historians now see one of the busiest times of all.',['s:medieval-philosophy:Medieval philosophy']),
 ('The three empires',1500,1800,'c. 1500 to 1800','The Ottomans, the Safavids and the Mughals. Mullā Ṣadrā said in Persia that things are always in motion, right down to what they are.',['s:mulla-sadra:Mulla Sadra']),
 ('Modern times',1800,1990,'since about 1800','What should Muslims make of European science and power, and Jews of being modern citizens? The answers ran from starting again to going back.',['Wikipedia, Islamic philosophy, on the Nahda'])],
'greek':[
 ('The first philosophers',-600,-430,'c. 600 to 430 BCE','What is everything made of, and can it really change? People call them the Presocratics, though the last ones knew Socrates. The sophists came at the end of it, and asked about people instead.',['s:presocratics:Presocratic philosophy']),
 ('Classical Athens',-430,-310,'c. 430 to 323 BCE','Socrates, Plato and Aristotle, each the teacher of the next. It ends with Alexander the Great, who had Aristotle for a tutor.',['Routledge Encyclopedia of Philosophy, Ancient philosophy']),
 ('Hellenistic',-310,-31,'323 to 31 BCE','Alexander’s empire broke up, and philosophy turned to how to live in a big, uncertain world. Stoics, Epicureans and sceptics had an answer each.',['World History Encyclopedia, Hellenistic period, for the dates']),
 ('Under Rome',-31,230,'31 BCE to about 250 CE','An emperor and a freed slave were both Stoics. Others wrote commentaries on Plato and Aristotle, whose words were now classics.',['Routledge Encyclopedia of Philosophy, Ancient philosophy, on the imperial era']),
 ('Late antiquity',230,670,'c. 250 to 650','Plotinus made Plato into a ladder up to the One. Christians climbed it as well, and argued with the last pagan schools in Athens and Alexandria.',['s:neoplatonism:Neoplatonism']),
 ('Byzantium',670,1475,'c. 650 to 1453','The empire in Constantinople never stopped reading Greek. When the city fell, its scholars and its books went to Italy.',['s:byzantine-philosophy:Byzantine philosophy'])],
'russia':[
 ('First steps',1755,1825,'1755 to 1825','Moscow got a university in 1755. Radishchev wrote against serfdom, and was sent to Siberia for it.',['i:russian:Russian philosophy']),
 ('Under Nicholas I',1825,1860,'1825 to 1860','The tsar’s government distrusted philosophy so much that it closed the university departments in 1850. Chaadaev was declared insane, and Herzen left. One historian calls it a dark age.',['i:russian:Russian philosophy']),
 ('Before the revolution',1860,1917,'1860 to 1917','Philosophy came back to the universities, and novelists and anarchists did it outside them. Solovyov wanted to bring God, love and knowledge together.',['i:russian:Russian philosophy']),
 ('Soviet years',1917,1990,'1917 to 1991','Marxism was the only philosophy allowed. Some people were put on ships and sent abroad in 1922, and some, like Bakhtin, worked on quietly.',['i:russian:Russian philosophy'])],
'latin':[
 ('The Latin Fathers',150,550,'c. 200 to 525','The Roman world was coming apart. Augustine turned Plato into a Christian, and Boethius, waiting for his execution, asked how a good God allows it.',['s:medieval-philosophy:Medieval philosophy']),
 ('Monasteries',550,1100,'c. 550 to 1100','Books survived where monks copied them. There are few names, but two very bold ones: Eriugena and Anselm.',['s:medieval-philosophy:Medieval philosophy']),
 ('The twelfth century',1100,1198,'12th century','Students crowded into Paris to hear masters like Abelard. Logic became the thing to be good at.',['s:medieval-philosophy:Medieval philosophy']),
 ('The universities',1198,1410,'c. 1200 to 1400','Aristotle came back, by way of Arabic and Greek, and the new universities had to make sense of him. Aquinas, Duns Scotus and Ockham all did it differently.',['s:medieval-philosophy:Medieval philosophy']),
 ('Renaissance',1410,1660,'c. 1400 to 1600','Greek manuscripts, printing, a new continent and a divided church. People wrote for each other again and not only for the schools. Some start it earlier, with Petrarch.',['i:renaissa:Renaissance philosophy'])],
'france':[
 ('Renaissance',1470,1610,'16th century','France was tearing itself apart over religion. Montaigne went home and wrote about himself, and asked what anybody really knows.',['i:renaissa:Renaissance philosophy']),
 ('The age of Descartes',1610,1715,'17th century','Start again, and accept only what’s clear. Spinoza, Malebranche and Pascal all began from Descartes, and all ended somewhere else.',['s:descartes:Descartes']),
 ('The Enlightenment',1715,1802,'c. 1715 to 1794','Dare to use your own reason, and publish it as an encyclopedia. It was over when the Revolution turned to terror.',['s:enlightenment:the Enlightenment']),
 ('After the Revolution',1802,1880,'19th century','What do you put in the place of the king and the church? Science, said Comte. Freedom, said Tocqueville, but watch out for the majority.',['Cambridge History of French Thought, which starts its second half at 1789']),
 ('Twentieth century',1880,1990,'since about 1880','When Bergson lectured in New York, they say, the traffic jammed. Philosophy of science had its own tradition here, and so did Italy’s idealists. The existentialists and structuralists have streams of their own.',['Our own label'])],
'german':[
 ('Before Kant',1600,1772,'1600 to 1781','Leibniz thought that this was the best world God could have made, and Wolff turned it into a system that everyone had to study.',['s:18thGerman-preKant:18th-century German philosophy before Kant']),
 ('Kant and the idealists',1772,1833,'1781 to 1831','Fifty years from Kant’s first Critique to Hegel’s death, and most of modern philosophy comes out of them. The Romantics were in the next room.',['s:kant:Kant']),
 ('After Hegel',1833,1870,'1831 to 1870','The systems had collapsed and the sciences were winning. So what was philosophy for? Schopenhauer had known all along that Hegel was wrong, and at last people read him.',['Frederick Beiser, After Hegel: German Philosophy, 1840–1900 (2014)']),
 ('Back to Kant',1870,1917,'c. 1870 to 1918','That was the slogan. The neo-Kantians held most of the chairs of philosophy in Germany until the First World War.',['s:neo-kantianism:Neo-Kantianism']),
 ('Between the wars',1917,1990,'1918 to 1945','Cassirer defended the Weimar Republic, and Schmitt helped to bury it. The Nazis drove many of these people out, and killed Bonhoeffer.',['s:cassirer:Cassirer'])],
'phen':[
 ('Two loners',1800,1893,'19th century','Neither Kierkegaard nor Nietzsche had a school, and few people read them while they were writing. The existentialists claimed them later.',['s:existentialism:Existentialism']),
 ('The German years',1893,1937,'1900 to the 1930s','Husserl said: go back to the things themselves, just as they show up. His students went everywhere with that, and Heidegger the furthest.',['Herbert Spiegelberg, The Phenomenological Movement (1960), part 2']),
 ('The French years',1937,1963,'1930s to 1960s','Paris took it over. You’re free, said Sartre, and there’s no excuse. In exile, Arendt asked what people can do together.',['Herbert Spiegelberg, The Phenomenological Movement (1960), part 3']),
 ('Afterwards',1963,1990,'since the 1960s','Interpretation, the body, technology and God. The label is ours, since it hasn’t got a settled name.',['Our own label'])],
'crit':[
 ('Classical Marxism',1800,1914,'1840s to 1914','Marx began among Hegel’s rebellious students. He expected a revolution, and the next generation argued about how it would come.',['s:marx:Karl Marx']),
 ('Western Marxism',1914,1970,'1918 to the 1960s','It came in Russia and failed in the West. So they looked at culture, at films and factories and families, to see why. The Frankfurt School’s first generation is part of this.',['s:critical-theory:Critical theory']),
 ('The second generation',1970,1990,'since the 1960s','Habermas took over Horkheimer’s chair in 1964, and put his hope in how we talk to each other. Others gave Marx up.',['s:critical-theory:Critical theory'])],
'struct':[
 ('Structuralism',1890,1964.6,'1916 to the 1960s','Nothing means anything on its own, only by its place in a system. Saussure said it about words, and in the 1950s France said it about families, dreams, and steak and chips.',['Wikipedia, Post-structuralism, for the dates']),
 ('Poststructuralism',1964.6,1990,'since about 1966','The systems have holes in them, and somebody is always in charge of the plan. Derrida said so at a conference in Baltimore in 1966. Foucault stands on the line, and never accepted either word.',['Wikipedia, Post-structuralism, for the dates'])],
'analytic':[
 ('Before the rebellion',1800,1896,'19th century','Frege invented modern logic, and almost nobody noticed. In Austria, Brentano’s students asked how thoughts can be about things.',['s:frege:Frege']),
 ('Moore and Russell rebel',1896,1910,'1900 to 1910','They’d been taught that everything is one, and all of it thought. They answered that there are many things, and that they’re there whether anybody thinks of them or not.',['i:analytic-philosophy:Analytic philosophy']),
 ('Logical atoms',1910,1930,'1910 to 1930','Take a sentence apart with logic until you get down to simple facts. Russell and the early Wittgenstein thought the world is built the same way.',['i:analytic-philosophy:Analytic philosophy']),
 ('Logical positivism',1930,1945,'1930 to 1945','If you can’t say how you’d check it, it means nothing. That finished off metaphysics, or so they thought. Much of the Vienna Circle fled the Nazis, and took this to America.',['i:analytic-philosophy:Analytic philosophy']),
 ('Ordinary language',1945,1965,'1945 to 1965','Look at how we really use words, and the puzzles go away. Oxford, tea, and the later Wittgenstein. In America, Quine thought that philosophy should learn from science instead.',['i:analytic-philosophy:Analytic philosophy']),
 ('Everything at once',1965,1990,'since the mid 1960s','Metaphysics came back, and mind, science and God with it. There’s no shared doctrine any more, only a shared way of arguing.',['i:analytic-philosophy:Analytic philosophy'])],
'ethics':[
 ('Before Rawls',1900,1971,'1903 to 1971','Many English-speaking philosophers only asked what the word “good” means, as Moore had taught them to. The people here who said how to live were often outside the club.',['s:moore-moral:Moore’s moral philosophy']),
 ('After Rawls',1971,1990,'since 1971','A Theory of Justice came out, and it was respectable again to say what’s fair. Next came animals, famine, abortion, care and the people of the future.',['s:rawls:John Rawls'])],
'british':[
 ('The new science',1550,1704,'17th century','A civil war, a king without a head, and Newton. Hobbes, Conway and Locke asked what we can know, and who should rule us.',['s:locke:John Locke']),
 ('The Enlightenment',1704,1800,'18th century','Much of it was Scottish. Hume found that reason can’t hold up half of what we believe, and played backgammon to get over it.',['s:scottish-18th:the Scottish Enlightenment']),
 ('Mill and Darwin',1800,1872,'1800 to 1870','Count up the happiness, and ask who’s missing from the sum. Then Darwin explained where we came from.',['s:utilitarianism-history:the history of utilitarianism']),
 ('British idealism',1872,1908,'c. 1870 to 1910','Hegel came to Oxford, fifty years late. Reality is one big thought, they said, and the poor have a claim on us. Moore and Russell helped to finish it off.',['s:bosanquet:Bernard Bosanquet']),
 ('Back to realism',1908,1990,'since about 1900','Things are there whether we know them or not, and so are duties. Prichard and Ross thought we just see them. Most of Britain’s other philosophers are over in the analytic stream.',['Our own label'])],
'prag':[
 ('Colonies and revolution',1700,1825,'18th century','Edwards preached that God had already chosen, and Jefferson wrote that all men are created equal while he kept slaves.',['i:american-philosophy:American philosophy']),
 ('Emerson’s time',1825,1865,'1830s to 1860s','Trust yourself, go into the woods, and end slavery. Emerson and his friends are called the transcendentalists.',['i:american-philosophy:American philosophy']),
 ('Pragmatism',1865,1952,'1870s to 1950s','An idea is worth what it does. Peirce meant that for science, James for life, and Dewey for schools and democracy.',['s:pragmatism:Pragmatism']),
 ('Pragmatism again',1952,1990,'since the 1970s','Analytic philosophy had taken over the universities. Then Rorty, who’d been one of its own, came out for Dewey.',['s:pragmatism:Pragmatism'])],
'africa':[
 ('Slavery and abolition',1500,1860,'1600 to 1860','Amo took his degree in Germany after being given away as a child. Equiano, Douglass and Truth had been enslaved, and argued from what they knew.',['s:africana:Africana philosophy']),
 ('After emancipation',1860,1915,'1860 to 1915','Free, but not equal. Should you work your way up, fight in court, or leave for Africa? Du Bois, Wells and Cooper didn’t wait to be asked.',['s:africana:Africana philosophy']),
 ('Pan-Africanism and Négritude',1915,1960,'1915 to 1960','Black writers in Harlem, Paris and the Caribbean read each other, and turned an insult into a name for something to be proud of.',['s:negritude:Négritude']),
 ('Independence and civil rights',1960,1990,'since 1960','Seventeen African countries became independent in 1960. Philosophers there asked what African philosophy is, and Black feminists in America asked who’d been left out. The line at 1960 is ours.',['s:africana:Africana philosophy'])],
'latam':[
 ('Before the Spanish',1400,1521,'before 1521','Aztec poets asked whether anything on this slippery earth is real. Some historians don’t count it as philosophy. We do.',['s:latin-american-philosophy:Latin American philosophy']),
 ('Colonies',1521,1800,'1521 to about 1800','Las Casas argued before a council called by the king that the people of the Americas are fully human. Sor Juana defended a woman’s right to study.',['s:latin-american-philosophy:Latin American philosophy']),
 ('Independence',1800,1850,'c. 1800 to 1850','New countries needed laws, schools and an idea of themselves. Bello, a philosopher and a poet, wrote Chile’s civil code.',['s:latin-american-philosophy:Latin American philosophy']),
 ('Order and progress',1850,1910,'c. 1850 to 1910','Positivism promised that science would fix society, and Brazil put it on its flag. Martí and Rodó already wanted something with more soul.',['s:latin-american-philosophy:Latin American philosophy']),
 ('The rebellion',1910,1940,'1910 to 1940','Against positivism, that is. Freedom and art aren’t a branch of physics, said Caso and Vasconcelos. Mariátegui looked to the villages of the Andes.',['s:latin-american-philosophy:Latin American philosophy']),
 ('Finding its place',1940,1960,'1940 to 1960','Philosophy got its departments and journals. Zea asked whether a philosophy could be Latin American at all.',['s:latin-american-philosophy:Latin American philosophy']),
 ('Liberation',1960,1990,'since 1960','Begin from the poor. Freire did it for teaching, Gutiérrez for God, and Dussel for the whole of philosophy.',['s:liberation:Philosophy of liberation'])],
}
# the periods of a school: the stream, then the name on its band in schools.py. They show when that school is picked
IN={
'china':{
 'Daoism':[
  ('Laozi and Zhuangzi',-600,-206,'before 206 BCE','The two great books. Don’t push, and don’t be so sure of your words.',['s:daoism:Daoism']),
  ('Under the Han',-206,220,'206 BCE to 220 CE','Rulers were interested too. The Huainanzi, made at Liu An’s court, is a Daoist handbook for governing.',['s:daoism:Daoism']),
  ('Dark Learning',220,589,'3rd to 6th century','Wang Bi, who died at 23, and Guo Xiang turned the old books into metaphysics. Ji Kang played the zither at his own execution.',['s:neo-daoism:Neo-Daoism'])],
 'New Confucianism':[
  ('First generation',1911,1949,'1921 to 1949','Everyone else was throwing Confucius out. Liang Shuming and Xiong Shili came to him from Buddhism, and Feng Youlan with Western logic.',['s:confucianism-modern:Modern Confucianism']),
  ('Second generation',1949,1976,'1949 to the 1970s','In Hong Kong and Taiwan, away from Mao. In 1958 four of them published a manifesto for Chinese culture.',['s:confucianism-modern:Modern Confucianism']),
  ('Third generation',1976,1990,'since the 1980s','Tu Weiming took it to Harvard, and then back to mainland China. Not everyone agrees on who’s in which generation, or in the school at all.',['s:confucianism-modern:Modern Confucianism'])],
 'Korea':[
  ('Silla',600,918,'7th to 10th century','Wŏnhyo is said to have turned back on his way to China, because the water that he’d drunk happily in the dark turned out to be in a skull.',['s:korean-philosophy:Korean philosophy']),
  ('Koryŏ',918,1392,'918 to 1392','Buddhism was the state’s religion. Chinul brought its two sides together: study, and sitting still.',['s:korean-philosophy:Korean philosophy']),
  ('Chosŏn',1392,1910,'1392 to 1910','A Confucian state, and a very serious one. T’oegye and Yulgok argued over whether our feelings start from principle or from the body’s energy.',['s:korean-philosophy:Korean philosophy'])],
 'Japan':[
  ('Ancient and classical',604,1178,'604 to 1185','Buddhism came by way of Korea and China, and the court made it Japanese. Kūkai taught that you can become a Buddha in this very body.',['s:japanese-philosophy:Japanese philosophy']),
  ('Medieval',1178,1600,'1185 to 1600','War and famine. Hōnen, Shinran, Dōgen and Nichiren each cut Buddhism down to one thing that anybody can do.',['s:japanese-philosophy:Japanese philosophy']),
  ('Edo',1600,1868,'1600 to 1868','A long peace, with the country nearly closed. Confucians, Buddhists and lovers of old Japanese poetry all looked for what had been there at the start.',['s:japanese-philosophy:Japanese philosophy']),
  ('Modern',1868,1990,'since 1868','They had to invent a word for “philosophy” first, and Nishi Amane did. Within forty years Nishida had made something new with it.',['s:japanese-philosophy:Japanese philosophy'])]},
'buddhism':{
 'Chan and Zen':[
  ('Beginnings',430,750,'c. 500 to 750','Bodhidharma is mostly legend. The real beginnings are small groups of meditators in China’s mountains, and Huineng’s followers told the story that won.',['John McRae, Seeing through Zen (2003): proto-Chan and early Chan']),
  ('The great masters',750,950,'c. 750 to 950','Shouts, blows and strange answers. Many of the famous stories were written down much later.',['John McRae, Seeing through Zen (2003): middle Chan']),
  ('Song dynasty',950,1300,'c. 950 to 1300','Chan was now China’s official kind of Buddhism. Its old sayings became the riddles called kōans. Chinul took them up in Korea, and Dōgen brought his own way back to Japan.',['John McRae, Seeing through Zen (2003): Song-dynasty Chan'])],
 'Madhyamaka':[
  ('Early',100,450,'2nd to 5th century','Nāgārjuna and his student Āryadeva take other people’s ideas apart. Kumārajīva carries them to China.',['s:madhyamaka:Madhyamaka']),
  ('Middle',450,700,'c. 450 to 700','Do you need an argument of your own, or is it enough to show that the others’ fall over? Bhāviveka said the first, and Candrakīrti the second.',['s:madhyamaka:Madhyamaka']),
  ('Late',700,1040,'8th century','Śāntarakṣita put the mind-only school to work as a step on the way to emptiness, and then took the whole thing to Tibet. The three names are modern.',['s:madhyamaka:Madhyamaka'])]},
'islam':{
 'Sunni kalām':[
  ('The early theologians',850,1075,'10th and 11th century','They defended God’s power with a theory of atoms that he makes again at every moment.',['s:arabic-islamic-natural:Natural philosophy in the Arabic and Islamic world']),
  ('The later theologians',1075,1500,'from the 12th century','Ibn Khaldūn drew this line himself, at al-Ghazālī. From then on theologians used Aristotle’s logic, and Avicenna’s questions. He thought they’d mixed two things up.',['s:al-ghazali:al-Ghazālī','Ibn Khaldūn, Muqaddimah, chapter 6, on theology'])],
 'Jewish philosophy':[
  ('Alexandria',-100,150,'1st century CE','Philo read Moses and Plato, and thought they agreed. After him, hardly any Jewish philosophy has come down to us for more than eight hundred years.',['s:philo:Philo of Alexandria']),
  ('In the Islamic world',850,1200,'10th to 12th century','They wrote in Arabic, and read the same books as their Muslim neighbours. Maimonides is where it leads.',['s:maimonides:Maimonides']),
  ('In Christian Europe',1200,1550,'13th to 16th century','Now they wrote in Hebrew, in Provence, Spain and Italy, and argued over Maimonides. Crescas took Aristotle’s physics apart.',['Encyclopedia.com (Encyclopedia of Religion), Jewish philosophy'])]},
'greek':{
 'Stoicism':[
  ('Early Stoa',-310,-160,'c. 300 to 150 BCE','Zeno, Cleanthes and Chrysippus built the whole system, logic and physics included. We only have scraps of the hundreds of books they wrote.',['s:stoicism:Stoicism']),
  ('Middle Stoa',-160,-31,'2nd and 1st century BCE','Panaetius made it gentler and took it to Rome. Some scholars today doubt that this is a separate stage at all.',['s:stoicism:Stoicism']),
  ('Roman Stoa',-31,230,'1st and 2nd century CE','How do I get through today? Nearly all the Stoic books that survive whole come from here.',['s:stoicism:Stoicism'])],
 'Platonism':[
  ('Old Academy',-400,-268,'387 to about 268 BCE','Plato’s nephew took over after him, and he and Xenocrates tried to make a system out of the dialogues.',['i:midplato:Middle Platonism']),
  ('The sceptical Academy',-268,-126,'c. 268 to 86 BCE','Plato’s own school decided that Socrates had been right: nobody knows anything. Its heads stand with the sceptics on this map.',['i:ancient-greek-skepticism:Ancient Greek scepticism']),
  ('Middle Platonism',-126,250,'c. 80 BCE to 250 CE','Antiochus wanted the real Plato back, with real opinions. God’s mind became the place where the Forms are.',['i:midplato:Middle Platonism'])],
 'Scepticism':[
  ('Pyrrho',-330,-262,'c. 320 to 270 BCE','He wrote nothing. They say that he’d been to India with Alexander, and that nothing upset him.',['i:ancient-greek-skepticism:Ancient Greek scepticism']),
  ('The sceptical Academy',-262,-122,'c. 268 to 86 BCE','Arcesilaus and Carneades ran Plato’s school. Carneades argued for justice in Rome one day, and against it the next. Timon, who stands here too, was Pyrrho’s pupil, and made fun of them.',['i:ancient-greek-skepticism:Ancient Greek scepticism']),
  ('Pyrrho again',-122,250,'1st century BCE to 3rd century CE','Aenesidemus thought the Academy had gone soft, and went back to Pyrrho. Sextus Empiricus, a doctor, wrote it all down.',['i:ancient-greek-skepticism:Ancient Greek scepticism'])],
 'Aristotelianism':[
  ('The Lyceum',-350,-86,'335 to 86 BCE','Aristotle’s own school, with its garden and its library. After Theophrastus it faded.',['s:aristotle-commentators:Commentators on Aristotle']),
  ('The commentators',-86,650,'1st century BCE to 6th century CE','Somebody edited the lecture notes, and for centuries philosophy meant explaining them. Alexander did it best.',['s:aristotle-commentators:Commentators on Aristotle']),
  ('Arabic, Hebrew and Latin',1050,1320,'12th and 13th century','Averroes explained him in Córdoba, Maimonides in Cairo, and Aquinas in Paris. To all of them he was simply the Philosopher.',['s:medieval-philosophy:Medieval philosophy'])],
 'Church Fathers':[
  ('Before Nicaea',100,325,'before 325','Christians could be killed for it, and philosophers laughed at them. Origen answered in the philosophers’ own words.',['OrthodoxWiki, Patristics, for the division at Nicaea']),
  ('After Nicaea',325,760,'325 to about 750','A council called by the emperor had settled what to believe about Christ. What it meant took another four hundred years.',['OrthodoxWiki, Patristics, for the division at Nicaea'])]},
}
