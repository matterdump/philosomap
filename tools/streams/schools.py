"""Who lives in which school when a stream is opened.

One line per school, from left to right across the stream:
  (name on the map, the school whose text and members the sidebar shows, [people], where it starts and ends)

- Everyone in the stream has exactly one home, even if they belong to two schools. layout.py stops if anyone is missing or doubled.
- An empty second entry means "On their own": no school, and no entry in the sidebar's list of schools.
- People whose home is another stream, but who belong here second, are in GUESTS, further down. A school can have nobody but guests.
- A school whose second entry isn't a school or movement in index.html needs a text of its own, in TXT in streams.js.
- The last entry is None if the school just runs from its first person to its last. Otherwise it's the height
  on the map (0 to 4398, not a year) where it ends, or (start, end).
"""
CHINA=[
 ('Confucianism','Confucianism',['Confucius','Zisi','Mencius','Xunzi','Dong Zhongshu','Yang Xiong','Ban Zhao','Han Yu'],None),
 ('Neo-Confucianism','Neo-Confucianism',['Zhou Dunyi','Shao Yong','Zhang Zai','Wang Anshi','Cheng Hao','Chen Liang'],None),
 ('Cheng–Zhu','Cheng–Zhu school',['Cheng Yi','Zhu Xi','Luo Qinshun'],None),
 ('Lu–Wang','Lu–Wang school',['Lu Jiuyuan','Chen Xianzhang','Wang Yangming','Wang Gen','Li Zhi'],None),
 ('Qing philosophy','Qing philosophy',['Huang Zongxi','Gu Yanwu','Yan Yuan','Wang Fuzhi','Dai Zhen','Zhang Xuecheng'],None),
 ('New Confucianism','New Confucianism',['Liang Shuming','Zhang Junmai','Xiong Shili','Feng Youlan','Tang Junyi','Mou Zongsan','Tu Weiming'],4398),
 ('Reform','Hundred Days’ Reform',['Kang Youwei','Tan Sitong','Yan Fu','Liang Qichao','Hu Shi','Zhang Binglin'],None),
 ('Mohism','Mohism',['Mozi'],None),
 ('Legalism','Legalism',['Shang Yang','Shen Buhai','Shen Dao','Han Fei'],None),
 ('School of Names','School of Names',['Hui Shi','Gongsun Long'],None),
 ('Daoism','Daoism',['Laozi','Yang Zhu','Zhuangzi','Liu An','Wang Bi','Guo Xiang','Ji Kang'],4398),
 ('Chinese Buddhism','Chinese Buddhism',[],4398),
 ('Korea','Korea',['Sŏ Kyŏngdŏk','T’oegye','Yulgok','Im Yunjidang','Chŏng Yagyong'],4398),
 ('Japan','Japan',['Hayashi Razan','Nakae Tōju','Itō Jinsai','Ogyū Sorai','Andō Shōeki','Miura Baien','Motoori Norinaga','Nishi Amane','Fukuzawa Yukichi','Maruyama Masao'],4398),
 ('On their own','',['Sunzi','Zou Yan','Wang Chong'],None),
 ('On their own','',['Jin Yuelin','Li Zehou'],None),
]
GREEK=[
 ('Milesians','Milesian school',['Thales','Anaximander','Anaximenes'],None),
 ('Presocratics','Presocratics',['Heraclitus','Anaxagoras','Diogenes of Apollonia','Empedocles','Xenophanes'],None),
 ('Cynicism','Cynicism',['Antisthenes','Diogenes','Hipparchia'],None),
 ('Stoicism','Stoicism',['Zeno of Citium','Cleanthes','Chrysippus','Panaetius','Posidonius','Seneca','Musonius Rufus','Epictetus','Marcus Aurelius'],None),
 ('Socrates’ circle','Socratic circle',['Socrates','Xenophon','Aristippus','Euclid of Megara','Diodorus Cronus'],None),
 ('Sophists','Sophists',['Protagoras','Gorgias','Prodicus','Antiphon','Critias','Thrasymachus'],None),
 ('Platonism','Platonism',['Plato','Speusippus','Xenocrates','Antiochus of Ascalon','Philo of Alexandria','Plutarch','Numenius'],None),
 ('Neoplatonism','Neoplatonism',['Plotinus','Porphyry','Iamblichus','Hypatia','Syrianus','Proclus','Ammonius','Damascius','Philoponus','Simplicius','Olympiodorus'],None),
 ('Pythagoreans','Pythagoreanism',['Pythagoras','Alcmaeon','Philolaus','Archytas'],None),
 ('Scepticism','Scepticism',['Pyrrho','Timon of Phlius','Arcesilaus','Carneades','Philo of Larissa','Aenesidemus','Sextus Empiricus'],None),
 ('On their own','',['Cicero','Galen','Diogenes Laertius'],None),
 ('Aristotelianism','Aristotelianism',['Aristotle','Theophrastus','Alexander of Aphrodisias'],None),
 ('Epicureanism','Epicureanism',['Epicurus','Philodemus','Lucretius'],None),
 ('Atomists','Atomism',['Leucippus','Democritus'],None),
 ('Eleatics','Eleatic school',['Parmenides','Zeno of Elea','Melissus'],None),
 ('Church Fathers','Church Fathers',['Clement of Alexandria','Origen','Macrina','Gregory of Nyssa','Pseudo-Dionysius','Maximus the Confessor','John of Damascus'],None),
 ('Byzantium','Byzantium',['Psellos','John Italos','Petritsi','Plethon','Bessarion'],None),
]
BUDDHISM=[
 ('Shingon','Shingon',['Kūkai'],4398),
 ('Huayan','Huayan',['Wŏnhyo','Ŭisang','Fazang','Chengguan'],None),
 ('Tiantai and Nichiren','Tiantai',['Zhiyi','Saichō','Nichiren'],4398),
 ('Kyoto School','Kyoto School',['Nishida','Kuki Shūzō','Miki Kiyoshi','Tanabe','Watsuji','Nishitani'],4398),
 ('Chan and Zen','Chan',['Bodhidharma','Huineng','Mazu','Zongmi','Linji','Dahui','Chinul','Dōgen','Hakuin','D. T. Suzuki','Nhất Hạnh'],(None,4398)),
 ('On their own','',['Daosheng'],None),
 ('Pure Land','Pure Land Buddhism',['Huiyuan','Hōnen','Shinran'],4398),
 ('Early Buddhism','Early Buddhism',['Buddha','Aśvaghoṣa'],(0,700)),
 ('Madhyamaka','Madhyamaka',['Nāgārjuna','Āryadeva','Kumārajīva','Sengzhao','Buddhapālita','Bhāviveka','Jizang','Candrakīrti','Jñānagarbha','Śāntideva','Kamalaśīla','Śāntarakṣita'],(None,1040)),
 ('Tibetan Buddhism','Tibetan Buddhism',['Atiśa','Sakya Paṇḍita','Dolpopa','Longchenpa','Tsongkhapa','Gorampa','Mipham'],4398),
 ('Theravāda','Theravāda',['Buddhaghosa'],4398),
 ('Yogācāra','Yogācāra',['Asaṅga','Vasubandhu','Paramārtha','Sthiramati','Xuanzang'],None),
 ('Buddhist logic','Buddhist logic',['Dignāga','Dharmakīrti','Ratnakīrti'],None),
 ('Modern Chinese Buddhism','Modern Chinese Buddhism',['Taixu'],None),
 ('Dalit Buddhism','Dalit Buddhist movement',[],4398),
]
INDIA=[
 ('Indian Buddhism','Indian Buddhism',[],None),
 ('Cārvāka','Cārvāka',['Bṛhaspati','Jayarāśi'],None),
 ('Kashmir Shaivism','Kashmir Shaivism',['Utpaladeva','Abhinavagupta'],None),
 ('Vaiśeṣika','Vaiśeṣika',['Kaṇāda','Praśastapāda','Śrīdhara'],None),
 ('Nyāya','Nyāya',['Akṣapāda Gautama','Vātsyāyana','Uddyotakara','Jayanta Bhaṭṭa','Udayana'],(None,1370)),
 ('New Nyāya','New Nyāya',['Gaṅgeśa','Raghunātha','Gadādhara'],(None,2010)),
 ('Grammarians','Indian grammarians',['Pāṇini','Bhartṛhari'],None),
 ('Bhakti and Sikhism','Bhakti movement',['Kabir','Guru Nanak'],4398),
 ('Sāṃkhya and Yoga','Sāṃkhya',['Īśvarakṛṣṇa','Patañjali','Vijñānabhikṣu'],4398),
 ('Vedānta','Vedānta',['Yājñavalkya','Upanishads','Gārgī','Bādarāyaṇa'],(0,830)),
 ('Theistic Vedānta','Theistic Vedānta',['Yāmuna','Rāmānuja','Madhva','Vedānta Deśika','Vyāsatīrtha','Vallabha','Jīva Gosvāmī'],(None,4398)),
 ('Advaita Vedānta','Advaita Vedānta',['Gauḍapāda','Maṇḍana Miśra','Śaṅkara','Sureśvara','Vācaspati Miśra','Śrīharṣa','Vidyāraṇya','Madhusūdana'],(None,4398)),
 ('Neo-Vedānta','Neo-Vedānta',['Rammohan Roy','Vivekananda','Aurobindo','Radhakrishnan','K. C. Bhattacharyya'],4398),
 ('Mīmāṃsā','Mīmāṃsā',['Jaimini','Śabara','Kumārila','Prabhākara'],None),
 ('On their own','',['Kauṭilya','Bharata','Thiruvalluvar'],None),
 ('Reform and freedom','Reform and freedom',['Pandita Ramabai','Gandhi','Ambedkar','M. N. Roy'],None),
 ('Ājīvikas','Ājīvikas',['Makkhali Gosāla'],None),
 ('Jainism','Jainism',['Mahāvīra','Kundakunda','Umāsvāti','Siddhasena','Haribhadra','Hemacandra'],4398),
 ('Islam in India','Islam in India',[],4398),
 ('On their own','',['Tagore','Mohanty','Daya Krishna','Matilal'],None),
]
ISLAM=[
 ('Hanbalism','Hanbalism',['Ibn Taymiyya','Ibn al-Qayyim'],4398),
 ('Muʿtazila','Muʿtazila',['Wāṣil ibn ʿAṭāʾ','al-Naẓẓām','al-Jāḥiẓ','ʿAbd al-Jabbār'],None),
 ('Sunni kalām','Kalām',['al-Ashʿarī','al-Māturīdī','al-Juwaynī','al-Ghazālī','al-Shahrastānī','Fakhr al-Rāzī','al-Taftāzānī'],4398),
 ('Sufism','Sufism',['Rābiʿa','ʿAyn al-Quḍāt','Ibn ʿArabī','al-Qūnawī','Rumi','Sirhindī','Dara Shikoh','Shah Walī Allāh'],(None,4398)),
 ('Illuminationism','Illuminationism',['Suhrawardī','Ibn Kammūna'],None),
 ('School of Isfahan','School of Isfahan',['Mīr Dāmād','Mullā Ṣadrā','Sabzawārī'],4398),
 ('Ismaili philosophy','Ismaili philosophy',['al-Sijistānī','Brethren of Purity','Nāṣir Khusraw'],4398),
 ('Falsafa','Falsafa',['al-Kindī','al-Rāzī','al-Fārābī','Yaḥyā ibn ʿAdī','al-ʿĀmirī','Miskawayh','Avicenna','Abū al-Barakāt','al-Baghdādī','al-Khūnajī','al-Ṭūsī'],None),
 ('Andalusian falsafa','Al-Andalus',['Ibn Bājja','Ibn Ṭufayl','Averroes'],None),
 ('Jewish philosophy','Jewish philosophy',['Isaac Israeli','Saadya','Ibn Gabirol','Bahya ibn Paquda','Halevi','Abraham Ibn Ezra','Abraham Ibn Daud','Maimonides','Samuel Ibn Tibbon','Falaquera','Albalag','Gersonides','Abner of Burgos','Joseph Kaspi','Joseph Albo','Crescas','Delmedigo','Isaac Abrabanel','Judah Abrabanel'],None),
 ('Islamic modernism','Islamic modernism',['al-Ṭahṭāwī','Ahmad Khan','al-Afghānī','ʿAbduh','Iqbal','Rahman'],4398),
 ('Modern Jewish thought','Modern Jewish thought',['Kook','Scholem','Heschel','Soloveitchik','Leibowitz'],4398),
 ('On their own','',['Ibn al-Haytham','al-Bīrūnī','Ibn Ḥazm'],None),
 ('On their own','',['Ibn Khaldūn'],None),
 ('On their own','',['Nasr','Shariati','al-Attas','al-Jabri','Mernissi'],None),
]

# Pictures that stay off the plain map and show only once their stream is open (or with Detail on). Add or take out a name here, then run build.py
OPEN_ONLY='thales atoms meditations dynasties arc turing lightbeam jupiter arendttable'.split()

# the stream's id in index.html (data-s on its people), and its schools
STREAMS={'china':CHINA,'buddhism':BUDDHISM,'india':INDIA,'islam':ISLAM,'greek':GREEK}
# the stream's own name on the map (data-l)
LABELS={'china':'China','buddhism':'Buddhism','india':'India','islam':'Islamic and Jewish thought','greek':'Greece and Rome'}

# Guests: people whose home is another stream, but who belong to this one second. They stand in the opened stream as well, at their
# dates, on a patch of their own stream's colour, and are still only once on the map itself. Being influenced by a stream, or writing
# about it, isn't enough (see README.md). Each line is (where they stand, [people]). "Where" is the name of a school above or, for
# people on their own, the name of someone to stand with.
GUESTS={
 'china':[
  ('Chinese Buddhism',['Kumārajīva','Huiyuan','Sengzhao','Daosheng','Bodhidharma','Paramārtha','Zhiyi','Jizang','Xuanzang','Huineng','Fazang','Mazu','Chengguan','Zongmi','Linji','Dahui','Taixu']),
  ('Korea',['Wŏnhyo','Ŭisang','Chinul']),
  ('Japan',['Kūkai','Saichō','Hōnen','Shinran','Dōgen','Nichiren','Hakuin','Nishida','D. T. Suzuki','Tanabe','Kuki Shūzō','Watsuji','Miki Kiyoshi','Nishitani']),
 ],
 'buddhism':[
  ('Dalit Buddhism',['Ambedkar']),
  ('Modern Chinese Buddhism',['Zhang Binglin','Xiong Shili','Liang Shuming']),
  ('Chan and Zen',['Li Zhi']),
 ],
 'india':[
  ('Indian Buddhism',['Buddha','Aśvaghoṣa','Nāgārjuna','Āryadeva','Asaṅga','Vasubandhu','Buddhapālita','Dignāga','Bhāviveka','Sthiramati','Dharmakīrti','Candrakīrti','Śāntideva','Jñānagarbha','Śāntarakṣita','Kamalaśīla','Atiśa','Ratnakīrti']),
  ('Islam in India',['Sirhindī','Dara Shikoh','Shah Walī Allāh','Ahmad Khan','Iqbal']),
  ('Matilal',['Sen']),
 ],
 'islam':[
  ('Jewish philosophy',['Philo of Alexandria']),
  ('Modern Jewish thought',['Mendelssohn','Maimon','Hermann Cohen','Susman','Buber','Rosenzweig','Leo Strauss','Hans Jonas','Levinas']),
  ('Shariati',['Malcolm X']),
 ],
 'greek':[
  ('Church Fathers',['Tertullian','Augustine']),
  ('Neoplatonism',['Boethius','al-Sijistānī']),
  ('Aristotelianism',['Averroes','Maimonides','Albert the Great','Aquinas','Giles of Rome']),
 ],
}
def guests(stream):
    "the guests of a stream, as one list for each of its schools, in the order of STREAMS"
    BS=STREAMS[stream];out=[[] for _ in BS]
    for where,who in GUESTS.get(stream,[]):
        at=[i for i,b in enumerate(BS) if where in b[2] or b[1] and b[0]==where]
        assert len(at)==1,f'{stream}: no single place called {where}';out[at[0]]+=who
    every=[n for g in out for n in g];home={n for b in BS for n in b[2]}
    assert len(set(every))==len(every) and not home&set(every),f'{stream}: a guest is there twice, or is at home there: {[n for n in every if every.count(n)>1 or n in home]}'
    return out

# Every school has a picture. Where the map's own pictures leave one without, it gets one here: (picture, school, who it stands beside).
# Most were drawn for this (tools/icons/art7.py). They have the class "sch" in index.html, and show nowhere but in their opened stream.
# The others are at home in another stream, and stand here as well while this one is open.
PICS={
 'china':[
  ('taiji','Neo-Confucianism','Zhou Dunyi'),('dawn','Qing philosophy','Huang Zongxi'),('oceanwave','New Confucianism','Xiong Shili'),
  ('mrscience','Reform','Hu Shi'),('cloudladder','Mohism','Mozi'),('stump','Legalism','Han Fei'),
  ('horserider','Korea','T’oegye'),('bodhi','Chinese Buddhism','Bodhidharma'),('dewmoon','Japan','Dōgen'),
  ('canal','Japan','Nishida'),
 ],
 'buddhism':[
  ('vajra','Shingon','Kūkai'),('goldlion','Huayan','Fazang'),('lotus','Tiantai and Nichiren','Zhiyi'),
  ('whitepath','Pure Land','Hōnen'),('debate','Tibetan Buddhism','Tsongkhapa'),('palmleaf','Theravāda','Buddhaghosa'),
  ('storehouse','Yogācāra','Vasubandhu'),('ninereasons','Buddhist logic','Dignāga'),('sutrablock','Modern Chinese Buddhism','Taixu'),
  ('stupadome','Dalit Buddhism','Ambedkar'),
 ],
 'india':[
  ('wolfprints','Cārvāka','Bṛhaspati'),('mirrorcity','Kashmir Shaivism','Abhinavagupta'),('motes','Vaiśeṣika','Kaṇāda'),
  ('postorman','Nyāya','Akṣapāda Gautama'),('damaru','Grammarians','Pāṇini'),('loom','Bhakti and Sikhism','Kabir'),
  ('lameblind','Sāṃkhya and Yoga','Īśvarakṛṣṇa'),('catkitten','Theistic Vedānta','Rāmānuja'),('frogwell','Neo-Vedānta','Vivekananda'),
  ('firealtar','Mīmāṃsā','Jaimini'),('threadball','Ājīvikas','Makkhali Gosāla'),('blindelephant','Jainism','Siddhasena'),
  ('twooceans','Islam in India','Dara Shikoh'),('wheel','Indian Buddhism','Buddha'),
 ],
 'islam':[
  ('citadel','Hanbalism','Ibn Taymiyya'),('anotherpillar','Muʿtazila','Wāṣil ibn ʿAṭāʾ'),('cottonfire','Sunni kalām','al-Ghazālī'),
  ('lights','Illuminationism','Suhrawardī'),('bluedome','School of Isfahan','Mullā Ṣadrā'),('animalscase','Ismaili philosophy','Brethren of Purity'),
  ('hayy','Andalusian falsafa','Ibn Ṭufayl'),('firmestbond','Islamic modernism','al-Afghānī'),
 ],
 'greek':[
  ('measure','Sophists','Protagoras'),('stormpig','Scepticism','Pyrrho'),('hagiasophia','Byzantium','Psellos'),
  ('city','Church Fathers','Augustine'),
 ],
}
