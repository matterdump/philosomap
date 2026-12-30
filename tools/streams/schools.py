"""Who lives in which school when a stream is opened.

One line per school, from left to right across the stream:
  (name on the map, the school whose text and members the sidebar shows, [people], where it starts and ends)

- Everyone in the stream has exactly one home, even if they belong to two schools. layout.py stops if anyone is missing or doubled.
- An empty second entry means "On their own": no school, and no entry in the sidebar's list of schools.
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
 ('Daoism','Daoism',['Laozi','Yang Zhu','Zhuangzi','Liu An','Wang Bi','Guo Xiang','Ji Kang'],None),
 ('Korea','Korea',['Sŏ Kyŏngdŏk','T’oegye','Yulgok','Im Yunjidang','Chŏng Yagyong'],None),
 ('Japan','Japan',['Hayashi Razan','Nakae Tōju','Itō Jinsai','Ogyū Sorai','Andō Shōeki','Miura Baien','Motoori Norinaga','Nishi Amane','Fukuzawa Yukichi','Maruyama Masao'],None),
 ('On their own','',['Sunzi','Zou Yan','Wang Chong'],None),
 ('On their own','',['Jin Yuelin','Li Zehou'],None),
]
GREEK=[
 ('Milesians','Milesian school',['Thales','Anaximander','Anaximenes'],None),
 ('Presocratics','Presocratics',['Heraclitus','Anaxagoras','Diogenes of Apollonia','Empedocles','Xenophanes'],None),
 ('Cynicism','Cynicism',['Antisthenes','Diogenes','Hipparchia'],None),
 ('Stoicism','Stoicism',['Zeno of Citium','Cleanthes','Chrysippus','Panaetius','Posidonius','Seneca','Musonius Rufus','Epictetus','Marcus Aurelius'],None),
 ('Socrates’ circle','Socratic circle',['Socrates','Xenophon','Aristippus','Euclid of Megara','Diodorus Cronus'],None),
 ('Pythagoreans','Pythagoreanism',['Pythagoras','Alcmaeon','Philolaus','Archytas'],None),
 ('Platonism','Platonism',['Plato','Speusippus','Xenocrates','Antiochus of Ascalon','Philo of Alexandria','Plutarch','Numenius'],None),
 ('Neoplatonism','Neoplatonism',['Plotinus','Porphyry','Iamblichus','Hypatia','Syrianus','Proclus','Ammonius','Damascius','Philoponus','Simplicius','Olympiodorus'],None),
 ('Scepticism','Scepticism',['Pyrrho','Timon of Phlius','Arcesilaus','Carneades','Philo of Larissa','Aenesidemus','Sextus Empiricus'],None),
 ('On their own','',['Cicero','Galen','Diogenes Laertius'],None),
 ('Aristotelianism','Aristotelianism',['Aristotle','Theophrastus','Alexander of Aphrodisias'],None),
 ('Sophists','Sophists',['Protagoras','Gorgias','Prodicus','Antiphon','Critias','Thrasymachus'],None),
 ('Epicureanism','Epicureanism',['Epicurus','Philodemus','Lucretius'],None),
 ('Atomists','Atomism',['Leucippus','Democritus'],None),
 ('Eleatics','Eleatic school',['Parmenides','Zeno of Elea','Melissus'],None),
 ('Church Fathers','Church Fathers',['Clement of Alexandria','Origen','Macrina','Gregory of Nyssa','Pseudo-Dionysius','Maximus the Confessor','John of Damascus'],None),
 ('Byzantium','Byzantium',['Psellos','John Italos','Petritsi','Plethon','Bessarion'],None),
]
BUDDHISM=[
 ('Shingon','Shingon',['Kūkai'],None),
 ('Huayan','Huayan',['Wŏnhyo','Ŭisang','Fazang','Chengguan'],None),
 ('Tiantai and Nichiren','Tiantai',['Zhiyi','Saichō','Nichiren'],None),
 ('Kyoto School','Kyoto School',['Nishida','Kuki Shūzō','Miki Kiyoshi','Tanabe','Watsuji','Nishitani'],None),
 ('Chan and Zen','Chan',['Bodhidharma','Huineng','Mazu','Zongmi','Linji','Dahui','Chinul','Dōgen','Hakuin','D. T. Suzuki','Nhất Hạnh'],(None,4398)),
 ('On their own','',['Daosheng'],None),
 ('Pure Land','Pure Land Buddhism',['Huiyuan','Hōnen','Shinran'],None),
 ('Early Buddhism','Early Buddhism',['Buddha','Aśvaghoṣa'],(0,700)),
 ('Madhyamaka','Madhyamaka',['Nāgārjuna','Āryadeva','Kumārajīva','Sengzhao','Buddhapālita','Bhāviveka','Jizang','Candrakīrti','Jñānagarbha','Śāntideva','Kamalaśīla','Śāntarakṣita'],(None,1040)),
 ('Tibetan Buddhism','Tibetan Buddhism',['Atiśa','Sakya Paṇḍita','Dolpopa','Longchenpa','Tsongkhapa','Gorampa','Mipham'],(975,None)),
 ('Theravāda','Theravāda',['Buddhaghosa'],(610,None)),
 ('Yogācāra','Yogācāra',['Asaṅga','Vasubandhu','Paramārtha','Sthiramati','Xuanzang'],None),
 ('Buddhist logic','Buddhist logic',['Dignāga','Dharmakīrti','Ratnakīrti'],None),
 ('On their own','',['Taixu'],None),
]
INDIA=[
 ('Cārvāka','Cārvāka',['Bṛhaspati','Jayarāśi'],None),
 ('Kashmir Shaivism','Kashmir Shaivism',['Utpaladeva','Abhinavagupta'],None),
 ('Vaiśeṣika','Vaiśeṣika',['Kaṇāda','Praśastapāda','Śrīdhara'],None),
 ('Nyāya','Nyāya',['Akṣapāda Gautama','Vātsyāyana','Uddyotakara','Jayanta Bhaṭṭa','Udayana'],(None,1370)),
 ('New Nyāya','New Nyāya',['Gaṅgeśa','Raghunātha','Gadādhara'],(None,2010)),
 ('Grammarians','Indian grammarians',['Pāṇini','Bhartṛhari'],None),
 ('Bhakti and Sikhism','Bhakti movement',['Kabir','Guru Nanak'],None),
 ('Sāṃkhya and Yoga','Sāṃkhya',['Īśvarakṛṣṇa','Patañjali','Vijñānabhikṣu'],None),
 ('Vedānta','Vedānta',['Yājñavalkya','Upanishads','Gārgī','Bādarāyaṇa'],(0,830)),
 ('Theistic Vedānta','Theistic Vedānta',['Yāmuna','Rāmānuja','Madhva','Vedānta Deśika','Vyāsatīrtha','Vallabha','Jīva Gosvāmī'],(None,2100)),
 ('Advaita Vedānta','Advaita Vedānta',['Gauḍapāda','Maṇḍana Miśra','Śaṅkara','Sureśvara','Vācaspati Miśra','Śrīharṣa','Vidyāraṇya','Madhusūdana'],(None,2290)),
 ('Neo-Vedānta','Neo-Vedānta',['Rammohan Roy','Vivekananda','Aurobindo','Radhakrishnan','K. C. Bhattacharyya'],None),
 ('Mīmāṃsā','Mīmāṃsā',['Jaimini','Śabara','Kumārila','Prabhākara'],None),
 ('On their own','',['Kauṭilya','Bharata','Thiruvalluvar'],None),
 ('Reform and freedom','Reform and freedom',['Pandita Ramabai','Gandhi','Ambedkar','M. N. Roy'],None),
 ('Ājīvikas','Ājīvikas',['Makkhali Gosāla'],None),
 ('Jainism','Jainism',['Mahāvīra','Kundakunda','Umāsvāti','Siddhasena','Haribhadra','Hemacandra'],None),
 ('On their own','',['Tagore','Mohanty','Daya Krishna','Matilal'],(None,4398)),
]
ISLAM=[
 ('Hanbalism','Hanbalism',['Ibn Taymiyya','Ibn al-Qayyim'],None),
 ('Muʿtazila','Muʿtazila',['Wāṣil ibn ʿAṭāʾ','al-Naẓẓām','al-Jāḥiẓ','ʿAbd al-Jabbār'],None),
 ('Sunni kalām','Kalām',['al-Ashʿarī','al-Māturīdī','al-Juwaynī','al-Ghazālī','al-Shahrastānī','Fakhr al-Rāzī','al-Taftāzānī'],None),
 ('Sufism','Sufism',['Rābiʿa','ʿAyn al-Quḍāt','Ibn ʿArabī','al-Qūnawī','Rumi','Sirhindī','Dara Shikoh','Shah Walī Allāh'],(None,2345)),
 ('Illuminationism','Illuminationism',['Suhrawardī','Ibn Kammūna'],None),
 ('School of Isfahan','School of Isfahan',['Mīr Dāmād','Mullā Ṣadrā','Sabzawārī'],(1500,None)),
 ('Ismaili philosophy','Ismaili philosophy',['al-Sijistānī','Brethren of Purity','Nāṣir Khusraw'],None),
 ('Falsafa','Falsafa',['al-Kindī','al-Rāzī','al-Fārābī','Yaḥyā ibn ʿAdī','al-ʿĀmirī','Miskawayh','Avicenna','Abū al-Barakāt','al-Baghdādī','al-Khūnajī','al-Ṭūsī'],None),
 ('Andalusian falsafa','Al-Andalus',['Ibn Bājja','Ibn Ṭufayl','Averroes'],None),
 ('Jewish philosophy','Jewish philosophy',['Isaac Israeli','Saadya','Ibn Gabirol','Bahya ibn Paquda','Halevi','Abraham Ibn Ezra','Abraham Ibn Daud','Maimonides','Samuel Ibn Tibbon','Falaquera','Albalag','Gersonides','Abner of Burgos','Joseph Kaspi','Joseph Albo','Crescas','Delmedigo','Isaac Abrabanel','Judah Abrabanel'],None),
 ('Islamic modernism','Islamic modernism',['al-Ṭahṭāwī','Ahmad Khan','al-Afghānī','ʿAbduh','Iqbal','Rahman'],None),
 ('Modern Jewish thought','Modern Jewish thought',['Kook','Scholem','Heschel','Soloveitchik','Leibowitz'],None),
 ('On their own','',['Ibn al-Haytham','al-Bīrūnī','Ibn Ḥazm'],None),
 ('On their own','',['Ibn Khaldūn'],None),
 ('On their own','',['Nasr','Shariati','al-Attas','al-Jabri','Mernissi'],(None,4398)),
]

# the stream's id in index.html (data-s on its people), and its schools
STREAMS={'china':CHINA,'buddhism':BUDDHISM,'india':INDIA,'islam':ISLAM,'greek':GREEK}
# the stream's own name on the map (data-l)
LABELS={'china':'China','buddhism':'Buddhism','india':'India','islam':'Islamic and Jewish thought','greek':'Greece and Rome'}
