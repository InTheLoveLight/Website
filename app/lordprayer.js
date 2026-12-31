// The first section of Prayers: the Lord's Prayer and the prayer rope. The Gospel verses come from readings.js, the prayer itself from "The basic prayers" (rites.js).
{const V=(k,a,b)=>READ[k].filter(v=>+v[0].split(':')[1]>=a&&+v[0].split(':')[1]<=b).map(v=>['V',v[1],v[2],0,v[0]]),B=s=>RIT.basic.rows.find(x=>x[0]===''&&x[1].startsWith(s));
RIT.ourfather={g:'Πάτερ ἡμῶν: ἡ Κυριακὴ Προσευχή',e:'Our Father: the Lord’s Prayer',pr:1,own:1,nav:[null,'jesusprayer'],get rows(){return [
['N','Εἶναι ἡ προσευχὴ ποὺ μᾶς δίδαξε ὁ ἴδιος ὁ Κύριος. Βρίσκεται στὸ κατὰ Ματθαῖον (6:9-13) καὶ στὸ κατὰ Λουκᾶν (11:2-4).','This is the prayer that the Lord himself taught us. It is in the Gospels of Matthew (6:9-13) and Luke (11:2-4).'],
['H','Πάτερ ἡμῶν','Our Father'],B('Πάτερ ἡμῶν'),
...(S.lang==='gr'?[]:[['H','Στὰ παλαιότερα ἀγγλικά','In the older English'],['','','Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done, on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil.']]),
['H','Τὸ τέλος','The ending'],['N','Στὴν ἐκκλησία ὁ ἱερέας συνεχίζει:','In church the priest continues:'],B('Ὅτι Σοῦ ἐστιν'),
['N','Ὅταν δὲν ὑπάρχει ἱερέας, λέμε:','When there is no priest, we say:'],['','Δι’ εὐχῶν τῶν ἁγίων Πατέρων ἡμῶν, Κύριε Ἰησοῦ Χριστὲ ὁ Θεὸς ἡμῶν, ἐλέησον ἡμᾶς. Ἀμήν.','Through the prayers of our holy Fathers, O Lord Jesus Christ our God, have mercy on us. Amen.'],
['H','Ὁ Ἰησοῦς διδάσκει πῶς νὰ προσευχόμαστε','Jesus teaches us how to pray'],['T','Κατὰ Λουκᾶν 11:1','Luke 11:1'],...V('LUK 11:1-10',1,1),['T','Κατὰ Ματθαῖον 6:5-13','Matthew 6:5-13'],...V('MAT 6:1-13',5,13),
['N','Τὰ ἀγγλικὰ τῶν Εὐαγγελίων εἶναι ἀπὸ τὴν King James Version.','The English of the Gospel readings is the King James Version.']]}};
RIT.jesusprayer={g:'Ἡ εὐχὴ τοῦ Ἰησοῦ καὶ τὸ κομποσχοίνι',e:'The Jesus Prayer and the prayer rope',pr:1,own:1,nav:['ourfather',null],get rows(){return [
['H','Ἡ εὐχή','The prayer'],B('Κύριε Ἰησοῦ Χριστέ, Υἱὲ'),
['N','Λέγεται καὶ πιὸ σύντομα:','It is also said in a shorter form:'],['','Κύριε Ἰησοῦ Χριστέ, ἐλέησόν με.','Lord Jesus Christ, have mercy on me.'],
['N','Γιὰ ὅλους μας:','For all of us:'],['','Κύριε Ἰησοῦ Χριστέ, ἐλέησον ἡμᾶς.','Lord Jesus Christ, have mercy on us.'],
['H','Τὸ κομποσχοίνι','The prayer rope'],['N','Εἶναι ἕνα σχοινὶ μὲ κόμπους, συνήθως μάλλινο, μὲ ἕναν σταυρό. Ἔχει συχνὰ 33, 50 ἢ 100 κόμπους. Σὲ κάθε κόμπο λέμε μία φορὰ τὴν εὐχή. Ἔτσι ὁ νοῦς μένει στὴν προσευχὴ καὶ δὲν μετρᾶ.','It is a rope with knots, usually of wool, with a cross. It often has 33, 50 or 100 knots. At each knot we say the prayer once. In this way the mind stays with the prayer and does not count.'],
['H','Πῶς προσευχόμαστε μὲ αὐτό','How to pray with it'],
['N','1. Βρίσκουμε ἕνα ἥσυχο μέρος καὶ κάνουμε τὸ σημεῖο τοῦ Σταυροῦ.','1. Find a quiet place and make the sign of the Cross.'],
['N','2. Κρατοῦμε τὸ κομποσχοίνι στὸ ἀριστερὸ χέρι, γιὰ νὰ μένει τὸ δεξὶ ἐλεύθερο γιὰ τὸν σταυρό μας.','2. Hold the rope in the left hand, so that the right hand is free for the sign of the Cross.'],
['N','3. Σὲ κάθε κόμπο λέμε τὴν εὐχή, ἀργὰ καὶ μὲ προσοχή, δυνατὰ ἢ ἀπὸ μέσα μας.','3. At each knot say the prayer, slowly and with attention, aloud or silently.'],
['N','4. Στὸ τέλος λέμε «Δι’ εὐχῶν τῶν ἁγίων Πατέρων ἡμῶν» καὶ κάνουμε πάλι τὸν σταυρό μας.','4. At the end say “Through the prayers of our holy Fathers”, and make the sign of the Cross again.'],
['N','Σημασία δὲν ἔχει ὁ ἀριθμός, ἀλλὰ ἡ προσοχὴ καὶ ἡ ταπείνωση. Ἀρκοῦν λίγα λεπτὰ γιὰ ἀρχή. Γιὰ κανόνα προσευχῆς ρωτᾶμε τὸν πνευματικό μας.','The number is not what matters, but attention and humility. A few minutes are enough to begin with. For a rule of prayer, ask your spiritual father.'],
['H','Γιὰ ἄλλους','For others'],['T','Γιὰ ἕναν ζωντανό','For someone living'],['','Κύριε Ἰησοῦ Χριστέ, ἐλέησον τὸν δοῦλόν σου (δεῖνα). Γιὰ γυναῖκα: τὴν δούλην σου (δεῖνα).','Lord Jesus Christ, have mercy on your servant (name).'],
['T','Γιὰ ἕναν κεκοιμημένο','For someone departed'],['','Κύριε, ἀνάπαυσον τὴν ψυχὴν τοῦ δούλου σου (δεῖνος). Γιὰ γυναῖκα: τῆς δούλης σου (δεῖνος).','Lord, give rest to the soul of your servant (name).'],
['T','Στὴν Παναγία','To the Mother of God'],['','Ὑπεραγία Θεοτόκε, σῶσον ἡμᾶς.','Most holy Theotokos, save us.'],
['H','Ἀπὸ τὴν Ἁγία Γραφή','From Holy Scripture'],['T','Ὁ Τελώνης · Κατὰ Λουκᾶν 18:13','The publican · Luke 18:13'],...V('LUK 18:10-14',13,13),['T','Ὁ τυφλὸς τῆς Ἱεριχοῦς · Κατὰ Λουκᾶν 18:38','The blind man of Jericho · Luke 18:38'],...V('LUK 18:35-43',38,38),['T','Αʹ Θεσσαλονικεῖς 5:17','1 Thessalonians 5:17'],...V('1TH 5:14-23',17,17),
['N','Τὰ ἀγγλικὰ τῶν ἀναγνωσμάτων εἶναι ἀπὸ τὴν King James Version.','The English of the Bible readings is the King James Version.']]}};}
