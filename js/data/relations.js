/* Relationships, conflicts and influence for the Characters section.
   Only relationships that the study notes support are listed. Characters with no supported link
   (for example April) are left unconnected on purpose.
   Pairs are [Afrikaans, English]. Chapter numbers come from the study notes, not the novel. */
window.DKE = window.DKE || {};

DKE.relTypes = {
  family:    { af:"Gesin", en:"Family", color:"#e8a33d", dash:"" },
  bio:       { af:"Biologiese familie", en:"Biological family", color:"#c987f0", dash:"" },
  friend:    { af:"Vriendskap", en:"Friendship", color:"#5ec27f", dash:"" },
  romantic:  { af:"Romanties", en:"Romantic", color:"#f26d9a", dash:"" },
  authority: { af:"Gesag", en:"Authority", color:"#7aa2ff", dash:"6 4" },
  teacher:   { af:"Onderwyser–leerder", en:"Teacher–learner", color:"#4fc3d9", dash:"" },
  support:   { af:"Ondersteunend", en:"Supportive", color:"#9bd35a", dash:"2 4" },
  conflict:  { af:"Konflik", en:"Conflict", color:"#ff5a5f", dash:"8 3" },
  community: { af:"Gemeenskap", en:"Community", color:"#a3a3ad", dash:"1 5" }
};

/* a, b = character ids. type = key of relTypes. Text says what the relationship is (and from where). */
DKE.edges = [
  /* Home family */
  {a:"tina", b:"lettie", type:"family", af:"Ma en dogter.", en:"Mother and daughter.", ch:[1,15]},
  {a:"tina", b:"at", type:"family", af:"Pa At het Tina grootgemaak (stiefpa).", en:"Pa At raised Tina (stepfather).", ch:[2,10,15]},
  {a:"lettie", b:"at", type:"family", af:"Getroud.", en:"Married.", ch:[2,12]},
  {a:"tina", b:"maaghretjie", type:"family", af:"Halfsuster (Pa At en Ma Lettie se dogter).", en:"Half-sister (daughter of Pa At and Ma Lettie).", ch:[13,15]},
  {a:"tina", b:"attie", type:"family", af:"Halfbroer (Pa At en Ma Lettie se seun).", en:"Half-brother (son of Pa At and Ma Lettie).", ch:[15]},
  {a:"at", b:"maaghretjie", type:"family", af:"Pa en dogter.", en:"Father and daughter.", ch:[15]},
  {a:"at", b:"attie", type:"family", af:"Pa en seun.", en:"Father and son.", ch:[15]},
  {a:"lettie", b:"maaghretjie", type:"family", af:"Ma en dogter.", en:"Mother and daughter.", ch:[15]},
  {a:"lettie", b:"attie", type:"family", af:"Ma en seun.", en:"Mother and son.", ch:[15]},
  /* Biological family */
  {a:"tina", b:"stefaans", type:"bio", af:"Stefaans is Tina se biologiese pa. Hy erken dit openlik in die loop van die verhaal.", en:"Stefaans is Tina’s biological father. He acknowledges it openly as the story goes on.", ch:[1,11,12,14]},
  {a:"tina", b:"oumies", type:"bio", af:"Ouma Martina is Tina se ouma; Tina is na haar vernoem.", en:"Ouma Martina is Tina’s grandmother; Tina is named after her.", ch:[10,14]},
  {a:"stefaans", b:"oumies", type:"bio", af:"Oumies is Stefaans se ma.", en:"Oumies is Stefaans’s mother.", ch:[14]},
  {a:"stefaans", b:"lettie", type:"bio", af:"Tina se biologiese ouers. Die notas sê min oor hul verlede; nie teen die roman geverifieer nie.", en:"Tina’s biological parents. The notes say little about their past; not verified against the novel.", ch:[12]},
  /* Romantic */
  {a:"stefaans", b:"dale", type:"romantic", af:"Verloof; hulle kondig hul troue in hoofstuk 12 aan.", en:"Engaged; they announce their wedding in chapter 12.", ch:[12]},
  /* School and teachers */
  {a:"dale", b:"tina", type:"teacher", af:"Juffrou Dale is Tina se onderwyseres en netbalafrigter.", en:"Miss Dale is Tina’s teacher and netball coach.", ch:[3,4,6,9,12]},
  {a:"plaatjies", b:"tina", type:"teacher", af:"Hy bestuur die skoolkoerant en nooi Tina om te skryf.", en:"He runs the school newspaper and invites Tina to write.", ch:[3,4]},
  {a:"debruyn", b:"tina", type:"teacher", af:"Sondagskoolonderwyser; beantwoord haar vraag oor ’n Bybelvers.", en:"Sunday school teacher; answers her question about a Bible verse.", ch:[11]},
  {a:"ruan", b:"dale", type:"authority", af:"Juffrou Dale stuur Ruan uit die klas (h4).", en:"Miss Dale sends Ruan out of class (ch 4).", ch:[4]},
  /* Friendship */
  {a:"tina", b:"jakob", type:"friend", af:"Kinderjare-maats. Jakob dien later as Tina se ‘engel’ en gids.", en:"Childhood companions. Jakob later acts as Tina’s ‘angel’ and guide.", ch:[1,13,15]},
  {a:"tina", b:"loisie", type:"friend", af:"Koshuismaats; Loisie praat Tina om na die begrafnis te gaan.", en:"Hostel friends; Loisie persuades Tina to go to the funeral.", ch:[5,9,13,14]},
  {a:"tina", b:"lindiwe", type:"friend", af:"Koshuismaats en besigheidsvennote.", en:"Hostel friends and business partners.", ch:[3,8,14]},
  {a:"tina", b:"hanmarie", type:"friend", af:"Tina se eerste wit vriendin; die koekies word by haar huis gemaak.", en:"Tina’s first white friend; the biscuits are made at her home.", ch:[4,7,12]},
  /* Supportive */
  {a:"andries", b:"tina", type:"support", af:"Raai haar om by die koöperasie te wag vir ’n rit.", en:"Advises her to wait at the co-op for a lift.", ch:[5]},
  {a:"bessie", b:"tina", type:"support", af:"Die koshuiskok sien die litteken en vra daaroor.", en:"The hostel cook sees the scar and asks about it.", ch:[8]},
  {a:"buffel", b:"jakob", type:"support", af:"Bid vir Jakob en bring hom ná die biduur huis toe.", en:"Prays for Jakob and takes him home after the prayer meeting.", ch:[3,15]},
  {a:"mevcoetzee", b:"tina", type:"support", af:"Neem Tina en Ma Lettie dorp toe om in te skryf.", en:"Takes Tina and Ma Lettie to town to enrol her.", ch:[3]},
  /* Family elsewhere */
  {a:"jakob", b:"merlin", type:"family", af:"Ma en seun.", en:"Mother and son.", ch:[2,8,13]},
  {a:"lya", b:"ketlin", type:"family", af:"Ma en dogter.", en:"Mother and daughter.", ch:[4]},
  {a:"ketlin", b:"david", type:"family", af:"Getroud.", en:"Married.", ch:[4,5]},
  {a:"sanna", b:"ketot", type:"family", af:"Getroud.", en:"Married.", ch:[2]},
  {a:"sanna", b:"evaan", type:"family", af:"Ma en seun.", en:"Mother and son.", ch:[2]},
  {a:"ketot", b:"evaan", type:"family", af:"Pa en seun (afgelei uit die notas).", en:"Father and son (inferred from the notes).", ch:[2]},
  /* Authority and work */
  {a:"stefaans", b:"lya", type:"authority", af:"Ant Lya is Stefaans se huishulp; die geld vir Tina gaan deur haar.", en:"Aunt Lya is Stefaans’s domestic worker; the money for Tina goes through her.", ch:[1,3]},
  {a:"mevcoetzee", b:"lettie", type:"authority", af:"Mevrou Coetzee is die plaaseienares; Ma Lettie werk daar.", en:"Mrs Coetzee owns the farm; Ma Lettie works there.", ch:[3]},
  {a:"seekoei", b:"tina", type:"authority", af:"Die polisieman ondervra Tina oor Jakob.", en:"The policeman questions Tina about Jakob.", ch:[3]},
  {a:"mpemba", b:"tina", type:"authority", af:"Die konstabel is by die ondervraging.", en:"The constable is present at the questioning.", ch:[3]},
  {a:"seekoei", b:"mpemba", type:"community", af:"Polisiekollegas wat saam kom.", en:"Police colleagues who come together.", ch:[3]},
  /* Community */
  {a:"tina", b:"ketlin", type:"community", af:"Tina bly soms by Ant Ketlin oor in die dorp.", en:"Tina sometimes stays over with Aunt Ketlin in town.", ch:[4,5,9,14]},
  {a:"tina", b:"david", type:"community", af:"Tina bly ook by Uncle David oor.", en:"Tina also stays over with Uncle David.", ch:[4,5]},
  {a:"tina", b:"lya", type:"community", af:"Tina help Ant Lya en gaan later weer ‘help’.", en:"Tina helps Aunt Lya and later goes to ‘help’ again.", ch:[1,3]},
  {a:"tina", b:"buffel", type:"community", af:"Tina besoek sy kerk; sy vermy sy gesprekke.", en:"Tina visits his church; she keeps conversations short.", ch:[6]},
  /* Conflict */
  {a:"tina", b:"lettie", type:"conflict", af:"Ma Lettie slaan Tina oor die geld (h2) en weier dat sy by Stefaans gaan woon (h12).", en:"Ma Lettie hits Tina over the money (ch 2) and refuses to let her live with Stefaans (ch 12).", ch:[2,12]},
  {a:"tina", b:"at", type:"conflict", af:"Pa At voel seergemaak oor die geld (h2) en beskuldig Tina dat sy by die wit mense wil wees (h3).", en:"Pa At is hurt about the money (ch 2) and accuses Tina of wanting to be with the white people (ch 3).", ch:[2,3]},
  {a:"lettie", b:"stefaans", type:"conflict", af:"Ma Lettie weier dat Tina by Stefaans en Juffrou Dale woon (h12).", en:"Ma Lettie refuses to let Tina live with Stefaans and Miss Dale (ch 12).", ch:[12]},
  {a:"lettie", b:"merlin", type:"conflict", af:"Ma Lettie slaan die bottel uit Ant Merlin se hand en klap haar (h2). Dit begin as ’n beskermende daad maar lei tot ’n bakleiery.", en:"Ma Lettie knocks the bottle from Aunt Merlin’s hand and slaps her (ch 2). It begins as a protective act but leads to a fight.", ch:[2]},
  {a:"sanna", b:"lettie", type:"conflict", af:"Ant Sanna gryp Ma Lettie by die hare tydens die bakleiery (h2).", en:"Aunt Sanna grabs Ma Lettie by the hair during the fight (ch 2).", ch:[2]},
  {a:"ketot", b:"lettie", type:"conflict", af:"Oompie Ketôt gryp Ma Lettie se hand en sy klap hom (h2).", en:"Oompie Ketôt grabs Ma Lettie’s hand and she slaps him (ch 2).", ch:[2]},
  {a:"evaan", b:"at", type:"conflict", af:"Evaan pluk ’n mes uit en Pa At hardloop om die huis (h2).", en:"Evaan pulls out a knife and Pa At runs around the house (ch 2).", ch:[2]},
  {a:"ruan", b:"jakob", type:"conflict", af:"Ruan maak ’n lelike opmerking oor Jakob (h4). Jakob is nie self teenwoordig nie; dit is een opmerking, nie ’n voortgesette stryd nie.", en:"Ruan makes a nasty remark about Jakob (ch 4). Jakob is not present; it is one remark, not an ongoing struggle.", ch:[4]}
];

/* Conflict analysis. who = character ids. res: "yes" | "partly" | "no" | "na". k = f / i / v as in the profiles. */
DKE.conflicts = [
  {id:"money", who:["tina","lettie","at"], kind:["Familiekonflik","Family conflict"],
   cause:["Tina vra Stefaans vir geld sonder om dit vooraf met haar ouers te bespreek.","Tina asks Stefaans for money without first discussing it with her parents."],
   wants:["Tina wil in Afrikaans leer. Ma Lettie en Pa At wil beskerm wat hulle het en voel dat hulle nie genoeg kan gee nie.","Tina wants to learn in Afrikaans. Ma Lettie and Pa At want to protect what they have and feel they cannot give enough."],
   why:["Die notas sê Pa At voel seergemaak (h2) en Ma Lettie is woedend (h2). Die volle redes word nie uitgespel nie.","The notes say Pa At feels hurt (ch 2) and Ma Lettie is furious (ch 2). The full reasons are not spelled out."],
   result:["Ma Lettie slaan Tina; Pa At beskuldig haar later dat sy by die wit mense wil wees (h3).","Ma Lettie hits Tina; Pa At later accuses her of wanting to be with the white people (ch 3)."],
   resolved:"partly", resText:["Die gesin bly saam. Pa At gee in hoofstuk 12 toestemming dat Tina blommemeisie is; Ma Lettie vertel in hoofstuk 15 die waarheid.","The family stays together. Pa At gives permission in chapter 12 for Tina to be flower girl; Ma Lettie tells the truth in chapter 15."],
   end:["Dit maak die waarheidsgesprek in hoofstuk 15 nodig.","It makes the truth-telling scene in chapter 15 necessary."], class:"obstacle", ch:[2,3,12,15], k:"f"},
  {id:"custody", who:["lettie","stefaans","dale","tina"], kind:["Botsende belange","Conflicting interests"],
   cause:["Stefaans en Juffrou Dale wil Tina by hulle laat woon (h12).","Stefaans and Miss Dale want Tina to live with them (ch 12)."],
   wants:["Ma Lettie wil Tina by haar gesin hou. Stefaans wil Tina erken en help.","Ma Lettie wants to keep Tina with her family. Stefaans wants to acknowledge and help Tina."],
   why:["Ma Lettie sê Tina is haar en Pa At se kind (h12).","Ma Lettie says Tina is hers and Pa At’s child (ch 12)."],
   result:["Ma Lettie weier. Tina het gemengde gevoelens.","Ma Lettie refuses. Tina has mixed feelings."],
   resolved:"yes", resText:["Tina bly by haar eie gesin; Stefaans bly betrokke as haar pa.","Tina stays with her own family; Stefaans stays involved as her father."],
   end:["Dit wys dat aanvaarding nie beteken dat Tina haar gesin verlaat nie.","It shows that acceptance does not mean Tina leaves her family."], class:"interests", ch:[12], k:"f"},
  {id:"merlin", who:["lettie","merlin"], kind:["Konfrontasie wat as hulp begin","Confrontation that begins as help"],
   cause:["Ma Lettie sien dat Ant Merlin se bottel paraffien bevat (h2).","Ma Lettie realises that Aunt Merlin’s bottle contains paraffin (ch 2)."],
   wants:["Ma Lettie wil Ant Merlin keer om haarself leed aan te doen.","Ma Lettie wants to stop Aunt Merlin from harming herself."],
   why:["Die notas sê Ma Lettie besef Ant Merlin wil haarself leed aandoen.","The notes say Ma Lettie realises Aunt Merlin means to harm herself."],
   result:["Die klap breek ’n bakleiery los; Ant Merlin sê later dit was die eerste keer in ’n lang tyd dat sy iets gevoel het.","The slap sets off a fight; Aunt Merlin later says it was the first time in a long while that she felt something."],
   resolved:"na", resText:["Die notas wys geen blywende vyandskap nie.","The notes show no lasting enmity."],
   end:["Geen direkte invloed; dit wys die gemeenskap se pyn en Jakob se agtergrond.","No direct effect; it shows the community’s pain and Jakob’s background."], class:"misunderstanding", ch:[2], k:"f"},
  {id:"christmas", who:["sanna","ketot","evaan","lettie","at"], kind:["Gemeenskapskonflik","Community conflict"],
   cause:["Die voorval met Ant Merlin se bottel brei uit tot ’n groot bakleiery waar daar gedrink word (h2).","The incident with Aunt Merlin’s bottle grows into a big fight where there is drinking (ch 2)."],
   wants:["Nie in die notas gesê nie.","Not stated in the notes."],
   why:["Nie in die notas gesê nie. Nog nie teen die roman geverifieer nie.","Not stated in the notes. Not yet verified against the novel."],
   result:["Mense gryp mekaar; Evaan pluk ’n mes uit en Pa At hardloop om die huis.","People grab one another; Evaan pulls out a knife and Pa At runs around the house."],
   resolved:"na", resText:["Die notas wys geen verdere gevolg nie.","The notes show no further consequence."],
   end:["Geen direkte invloed op die einde nie.","No direct effect on the ending."], class:"event", ch:[2], k:"v"},
  {id:"ruan", who:["ruan","dale","jakob"], kind:["Vooroordeel","Prejudice"],
   cause:["Ruan maak ’n lelike opmerking oor Jakob in die klas (h4).","Ruan makes a nasty remark about Jakob in class (ch 4)."],
   wants:["Nie in die notas gesê nie.","Not stated in the notes."],
   why:["Hanmarie sê Ruan se pa is op die beheerliggaam en dis hoekom hy dink hy kan doen wat hy wil (h4).","Hanmarie says Ruan’s father is on the governing body and that is why he thinks he can do what he pleases (ch 4)."],
   result:["Juffrou Dale stuur hom uit die klas.","Miss Dale sends him out of class."],
   resolved:"yes", resText:["Die voorval word in een toneel afgehandel.","The incident is dealt with in one scene."],
   end:["Geen direkte invloed nie.","No direct effect."], class:"antagonistic-minor", ch:[4], k:"f"},
  {id:"guilt", who:["tina","jakob"], kind:["Innerlike konflik","Internal conflict"],
   cause:["Tina se skuldgevoel oor Jakob en die pap-ongeluk.","Tina’s guilt about Jakob and the porridge accident."],
   wants:["Tina wil haar skuld verstaan en kan nie daaroor praat nie.","Tina wants to understand her guilt and cannot speak about it."],
   why:["Sy dink sy het Jakob se ongeluk veroorsaak (h13, h14).","She thinks she caused Jakob’s accident (ch 13, 14)."],
   result:["Tina raak neerslagtig na die begrafnis (h14).","Tina becomes depressed after the funeral (ch 14)."],
   resolved:"yes", resText:["Ma Lettie vertel in hoofstuk 15 die waarheid en troos haar. Een bron sê Tina is in die bed met haar ma en die kleintjies.","Ma Lettie tells the truth in chapter 15 and comforts her. One source says Tina is in bed with her mother and the little ones."],
   end:["Dit is die hart van die einde.","It is the heart of the ending."], class:"internal", ch:[13,14,15], k:"f"}
];

DKE.antagonists = {
  genuine: { af:"Geen werklike antagonis word in die studienotas gevestig nie. Dit is ’n interpretasie: die grootste teenstand kom van armoede, stilte en vooroordeel, nie van ’n skurk nie.", en:"No genuine antagonist is established in the study notes. This is an interpretation: the strongest opposition comes from poverty, silence and prejudice, not from a villain." },
  obstacle: { af:"Ma Lettie en Pa At is struikelblokke vir Tina se plan, maar hulle optrede kom uit sorg en seer, nie uit vyandskap nie.", en:"Ma Lettie and Pa At are obstacles to Tina’s plan, but their actions come from care and hurt, not enmity." },
  hostile: { af:"Ruan maak ’n lelike opmerking oor Jakob (h4). Dit is vyandig, maar hy verskyn net een keer en raak nie die einde nie.", en:"Ruan makes a nasty remark about Jakob (ch 4). That is hostile, but he appears only once and does not affect the ending." },
  unintended: { af:"Die pap-ongeluk (h13, terugflits) is ’n kinderongeluk, nie ’n skurk se daad nie. Dit is die onopsetlike oorsaak van Jakob se gesig en Tina se skuld.", en:"The porridge accident (ch 13, flashback) is a childhood accident, not a villain’s act. It is the unintended cause of Jakob’s face and of Tina’s guilt." },
  misunderstanding: { af:"Ant Ketlin se sarkastiese opmerking (h5) en Loisie se onbegrip by die begrafnis (h14) is misverstande, nie konflik nie.", en:"Aunt Ketlin’s sarcastic remark (ch 5) and Loisie’s incomprehension at the funeral (ch 14) are misunderstandings, not conflict." }
};

/* Order shown in the tier ranking. */
DKE.tiers = [
  {id:"central", af:"Sentrale karakters", en:"Central characters"},
  {id:"major",   af:"Belangrike newekarakters", en:"Major supporting characters"},
  {id:"minor",   af:"Kleiner newekarakters", en:"Minor supporting characters"},
  {id:"event",   af:"Gebeurtenisspesifieke karakters", en:"Event-specific characters"}
];

/* Groups for the filter chips and the grid. */
DKE.charGroups = [
  {id:"main", af:"Hoofkarakters", en:"Main characters"},
  {id:"home", af:"Huis op Coetzeesrus", en:"Home on Coetzeesrus"},
  {id:"engel", af:"Engelsplaas en biologiese familie", en:"Engelsplaas and biological family"},
  {id:"school", af:"Skool", en:"School"},
  {id:"community", af:"Gemeenskap", en:"Community"}
];
DKE.filters = [
  {id:"all", af:"Almal", en:"All"},
  {id:"main", af:"Hoofkarakters", en:"Main"},
  {id:"family", af:"Gesin", en:"Family"},
  {id:"bio", af:"Biologiese familie", en:"Biological family"},
  {id:"school", af:"Skool", en:"School"},
  {id:"friends", af:"Vriende", en:"Friends"},
  {id:"community", af:"Gemeenskap", en:"Community"}
];

DKE.differences = DKE.differences || [];
