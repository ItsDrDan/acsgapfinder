/* The approved topic maps (Dr. Dan, 2026-12-23): 11 topics per class, the skills in each, and what the study plan sends a student to.
   Edit this file, then run  node tools/build-data.js  (it checks every video, section, game and question count).
   topic: [id, name, starting nudge, skills]      nudge = small relative starting adjustment; never shown to students
   skill: [id, name, sort keys, {g: game, v: videos, s: textbook sections}]
     sort keys = the question skills in worksheets/tools/exam-topics*.json
     g = [game id, link query, mode name, opens]      opens 1 = the link opens that mode; 0 = the student picks it on the game's page
     v = [[YouTube id, start seconds]]
   Topics are listed in the order the class covers them. */
exports['3A']=[
['measure','Matter & measurement',0.27,[
 ['sigfig','Sig figs and reading instruments','count math sci read',{g:['sigfig','','Sig Figs in Math',0],v:[['c3m2L5Ni3wk',0]],s:['1.2']}],
 ['convert','Unit conversions, temperature and dose','metric cube words dose temp',{g:['dosage','mode=prefix','Practice',0],v:[['gVI0NWuv9VU',0]],s:['1.3']}],
 ['density','Density','density',{g:['algebratrainer','','Multiply & divide',0],v:[['USaNyE1y6gE',284]],s:['1.4']}],
 ['matter','Matter and its changes','matter',{v:[['YFd6XTQpI08',399]],s:['4.1']}]]],
['atoms','Atoms & electrons',0.27,[
 ['pne','Protons, isotopes, ions and average mass','count2 iso avg ions theory names table',{g:['periodicpursuit','mode=drill','Skill Drill',1],v:[['JmyWmu3RA6Q',0],['Ia26SFitnIE',174]],s:['2.4','2.8']}],
 ['light','Light and the Bohr model','light bohr',{g:['quantumchemistry','mode=light','light practice',1],v:[['AgKAXoYLRBA',0]],s:['3.1','3.2.1']}],
 ['config','Electron configurations','orb odiag config fam',{g:['quantumchemistry','mode=config','Electron configurations',1],v:[['a73T36_j0Xg',0]],s:['3.5','3.3']}],
 ['trends','Periodic trends','trend',{g:['quantumchemistry','mode=trends','Periodic trends',1],v:[['T6j9Gw1EyPU',685]],s:['3.6']}]]],
['naming','Formulas & naming',-0.75,[
 ['iform','Ionic formulas, with polyatomic ions','iform poly',{g:['polyatomic','mode=n2f','Write the Formula',1],v:[['A1-PS3fGOw8',0]],s:['4.5.2']}],
 ['iname','Naming ionic compounds','iname',{g:['saltmine','drill=roman','a practice set on Roman numeral names',1],v:[['CTvvJRGMdxY',0]],s:['4.6.1']}],
 ['mol','Molecular compounds and acids','cov acid',{g:['saltmine','drill=acids','a practice set on acid names',1],v:[['VjF8XYfvkLI',0],['hLxGdWoM7Fk',0]],s:['4.6.2','4.6.3']}],
 ['type','Ionic or molecular?','ctype',{g:['ionicformula','','Ionic or Covalent?',0],v:[['u_Y1sC58C7M',133]],s:['4.4']}]]],
['moles','Moles & stoichiometry',0.1,[
 ['mole','Grams, moles and particles','mole mm mmol part',{g:['moles','','Practice Quests, then Mole Road Map',0],v:[['wB01PrQBxVw',0]],s:['5.4','5.5']}],
 ['formula','Percent composition and formulas','pct emp',{g:['moles','','Practice Quests, then Formula Finder',0],v:[['r5ciwMWV8Ns',0],['ZtWHJci1vgc',87]],s:['5.7','5.6']}],
 ['stoich','Mole ratios and grams to grams','ratio molg gg solst gasst rxheat',{g:['stoichiometry','quest=mass','Mass Quest',1],v:[['x4VcJBZFGAY',0]],s:['11.1.1']}],
 ['limit','Limiting reactant and yield','limit yield',{g:['stoichiometry','quest=limiting','Limiting Reactants',1],v:[['7FP2lehyuRU',0],['EcT5aqQzaYA',0]],s:['11.2','11.3']}]]],
['lewis','Lewis structures & shapes',0.02,[
 ['lewis','Lewis structures and valence electrons','lewis vale',{g:['lewisstructures','mode=lewis','Lewis Builder',1],v:[['CGmbd2YwflY',0]],s:['6.2']}],
 ['shape','Molecular shapes and angles','shape',{g:['lewisstructures','mode=geometry','VSEPR Shapes',1],v:[['wD3b-7J0Xy0',0]],s:['6.3']}],
 ['polar','Polar bonds and molecules','polar bond',{g:['lewisstructures','mode=polarity','Polarity Lab',1],v:[['0fzuzHnkPAc',0]],s:['6.4']}]]],
['gases','Gases, states & IMFs',-0.27,[
 ['imf','Intermolecular forces','imf liquid',{g:['IMF','','Spot the Forces',0],v:[['CdA3Ov94lw0',0]],s:['6.5']}],
 ['heat','Heat and phase changes','heat energy pheat endo phase',{g:['thermochemistry','topic=mixed','Mixed Practice',1],v:[['r7isVoOlWyU',202],['udPzY15vH1w',0]],s:['7.5','7.6.3']}],
 ['kmt','Gas behavior (KMT)','kmt',{g:['gaslaws','quest=basics','Gas Basics',1],v:[['qcuMu3m77Yw',651]],s:['8.3']}],
 ['laws','Gas laws','laws comb ideal stp press partial gasrx',{g:['gaslaws','quest=change','Changing Conditions',1],v:[['efgNeWjlsGY',0]],s:['8.4','8.5']}]]],
['solutions','Solutions & osmosis',-0.55,[
 ['sol','Solubility and electrolytes','solub elec',{g:['reactions','','Blitz',0],v:[['drIkMSVAE0A',0],['dtdiKtrVQ5Y',0]],s:['9.1.3','9.1.2']}],
 ['pct','Percent concentration','conc',{g:['dosage','mode=percent','IV Fluids & Dilution',1],v:[['-G1zjTVpkgU',203]],s:['9.3.1']}],
 ['molar','Molarity and dilution','molar dilute solrx',{g:['stoichiometry','quest=solution','Solution Lab',1],v:[['oLCLggs3Zmw',111],['qwkB_gLdg6s',124]],s:['9.3.2','9.4.2']}],
 ['osmo','Osmosis and tonicity','osmo colli',{g:['IMF','mode=cell','Cell Lab',1],v:[['efD7e2XiNsM',807]],s:['9.5.2']}]]],
['reactions','Reaction types',1.13,[
 ['balance','Balancing equations','balance',{g:['reactions','','Balance',0],v:[['t65x7RaFeFY',146]],s:['10.3']}],
 ['types','Reaction types and products','rtype predict',{g:['reactions','','Predict',0],v:[['2MsgPQYwsjA',0]],s:['10.4','10.5']}],
 ['net','Solubility rules and net ionic equations','rules net',{g:['reactions','','Net Ionic',0],v:[['RsPUbM1DivA',0]],s:['10.6']}],
 ['redox','Oxidation and reduction','redox oxnum',{g:['redox','mode=ox','Oxidation Numbers',1],v:[['IsypcIC7XqA',0]],s:['10.8.1']}]]],
['acids','Acids, bases & pH',0.06,[
 ['pairs','Definitions and conjugate pairs','abdef',{g:['acidbase','mode=pairs','Proton Pairs',1],v:[['T8Uxtqoi1-8',0]],s:['12.2.1']}],
 ['strong','Strong or weak','strong',{g:['acidbase','mode=id','Acid or Base?',1],v:[['tGqiUbBxqec',0]],s:['12.2.3']}],
 ['ph','pH and pOH','ph phcalc',{g:['acidbase','mode=calc','pH Calculator',1],v:[['M5gCzKjb0kA',0]],s:['12.3.2']}],
 ['buffer','Neutralization and buffers','neut buffer',{g:['acidbase','mode=buffer','Buffer Lab',1],v:[['-UrwKIGAj08',0],['tbcxL9K3KBU',60]],s:['12.4','12.2.2']}]]],
['equilibrium','Rates & equilibrium',-0.47,[
 ['rate','Reaction rates and energy diagrams','rate',{g:['kinetics','mode=energy','Energy Hill',1],v:[['qatdA_ALnx8',130]],s:['13.1']}],
 ['dynamic','What equilibrium means','dynam',{g:['equilibrium','mode=lab','Particle Lab',1],v:[['qatdA_ALnx8',683]],s:['13.2']}],
 ['k','K: writing it, its size, calculating it','kexp kcalc ksize',{g:['equilibrium','mode=ideas','Big Ideas & K',1],v:[['-ie15qDdHjE',0]],s:['13.3']}],
 ['shift','Le Chatelier’s principle','lechat',{g:['equilibrium','mode=shift','Shift It!',1],v:[['JMRz9TRVUQg',0]],s:['13.4']}]]],
['nuclear','Nuclear chemistry',0.19,[
 ['decay','Radiation types and nuclear equations','radtype nuceq',{g:['nuclear','mode=balance','Balance It!',1],v:[['WDBiyaeivFY',84]],s:['14.2']}],
 ['half','Half-life','half',{g:['nuclear','mode=half','Half-Life Lab',1],v:[['tjAebD_t8PA',0]],s:['14.3']}],
 ['use','Dose, medicine, fission and fusion','rhealth rdose fission',{g:['nuclear','mode=ideas','Radiation & You',1],v:[['bZHo3kHvGi0',1431]],s:['14.4.6','14.4.7']}]]]];

exports['1A']=[
['measure','Measurement & matter',0.15,[
 ['sigfig','Sig figs and instruments','count math sci read',{g:['sigfig','','Sig Figs in Math',0],v:[['c3m2L5Ni3wk',0]],s:['1.5']}],
 ['convert','Conversions, temperature and density','words density temp',{g:['dosage','mode=prefix','Practice',0],v:[['gVI0NWuv9VU',0],['USaNyE1y6gE',284]],s:['1.6','1.4']}],
 ['matter','Matter and its changes','matter',{v:[['YFd6XTQpI08',399]],s:['1.2','1.3']}]]],
['atoms','Atoms, ions & naming',-0.17,[
 ['pne','Particles, ions and atomic theory','alaws pne ptab ions',{g:['periodicpursuit','mode=drill','Skill Drill',1],v:[['JmyWmu3RA6Q',0]],s:['2.3']}],
 ['avg','Isotopes and average mass','avg',{v:[['Ia26SFitnIE',714]],s:['2.3']}],
 ['names','Formulas and names','iform iname cov acid poly',{g:['saltmine','drill=roman','a practice set on Roman numeral names',1],v:[['CTvvJRGMdxY',0],['A1-PS3fGOw8',0]],s:['2.7']}]]],
['composition','Moles & composition',0.27,[
 ['mole','Grams, moles and particles','part mm',{g:['moles','','Practice Quests, then Mole Road Map',0],v:[['wB01PrQBxVw',0]],s:['3.1']}],
 ['formula','Percent composition, formulas and combustion','pct emp',{g:['moles','','Practice Quests, then Formula Finder',0],v:[['r5ciwMWV8Ns',0],['ZtWHJci1vgc',87]],s:['3.2']}]]],
['solutions','Solutions',0.07,[
 ['molar','Molarity and dilution','molar dilute',{g:['moles','','Practice Quests, then Solution Lab',0],v:[['oLCLggs3Zmw',111],['qwkB_gLdg6s',124]],s:['3.3']}],
 ['units','Other concentration units','conc mconc',{g:['moles','','Practice Quests, then Solution Lab',0],v:[['-G1zjTVpkgU',203]],s:['3.4']}],
 ['sol','Solubility and dissolving','solub1 dissol',{g:['IMF','mode=solutions','Solutions Lab',1],v:[['drIkMSVAE0A',0]],s:['11.3','11.1']}]]],
['reactions','Reactions & stoichiometry',0.03,[
 ['stoich','Balancing and mole–mass problems','balance gg',{g:['stoichiometry','quest=mass','Mass Quest',1],v:[['x4VcJBZFGAY',0]],s:['4.3','4.1']}],
 ['limit','Limiting reactant and yield','limit yield',{g:['stoichiometry','quest=limiting','Limiting Reactants',1],v:[['7FP2lehyuRU',0],['EcT5aqQzaYA',0]],s:['4.4']}],
 ['water','Precipitation, net ionic and electrolytes','solub net rtype elec',{g:['reactions','','Net Ionic',0],v:[['RsPUbM1DivA',0],['dtdiKtrVQ5Y',0]],s:['4.2']}],
 ['titr','Solution stoichiometry and titration','solst titr',{g:['stoichiometry','quest=solution','Solution Lab',1],v:[['tbcxL9K3KBU',60]],s:['4.5']}],
 ['redox','Redox and oxidation numbers','oxnum redox rbal activ',{g:['redox','mode=ox','Oxidation Numbers',1],v:[['IsypcIC7XqA',0]],s:['4.2']}]]],
['thermo','Thermochemistry',-0.25,[
 ['heat','Specific heat and calorimetry','heat calor',{g:['thermochemistry','topic=calorimetry','Calorimetry',1],v:[['1xjSCl5hsug',184],['r7isVoOlWyU',202]],s:['5.2']}],
 ['dh','Heat, work and heat of reaction','endo first dhrx',{g:['thermochemistry','topic=enthalpy','Enthalpy Stoichiometry',1],v:[['XMlP-sRigPM',0]],s:['5.1','5.3']}],
 ['hess','Hess’s law, formation and bond energies','hess hf bondh',{g:['thermochemistry','topic=hess','Hess’s Law',1],v:[],s:['5.3']}]]],
['quantum','Light & electrons',0.15,[
 ['light','Light, photons and the Bohr model','light photo bohr wave',{g:['quantumchemistry','mode=light','light practice',1],v:[['AgKAXoYLRBA',0],['2QWO4oGxvfA',79]],s:['6.1','6.2']}],
 ['qn','Quantum numbers and orbitals','qn',{g:['quantumchemistry','mode=numbers','Quantum numbers',1],v:[['84sL9kEAVmQ',0]],s:['6.3']}],
 ['config','Electron configurations','config odiag',{g:['quantumchemistry','mode=config','Electron configurations',1],v:[['a73T36_j0Xg',0],['84sL9kEAVmQ',147]],s:['6.4']}]]],
['periodic','Periodic trends',0.07,[
 ['size','Atomic and ionic size','size',{g:['periodictrends','','ACS Style (Final Exam)',0],v:[['T6j9Gw1EyPU',885]],s:['6.5']}],
 ['ie','Ionization energy and electron affinity','ie',{g:['quantumchemistry','mode=trends','Periodic trends',1],v:[['T6j9Gw1EyPU',1278]],s:['6.5']}],
 ['en','Electronegativity, metals and effective charge','trend',{g:['quantumchemistry','mode=trends','Periodic trends',1],v:[['Wz23sE4KUBE',0]],s:['6.5','2.5']}]]],
['bonding','Bonding & shapes',-0.33,[
 ['bond','Bond type and lattice energy','enb ionb',{g:['lewisstructures','mode=polarity','Polarity Lab',1],v:[['u_Y1sC58C7M',246],['Wz23sE4KUBE',0]],s:['7.5','7.1']}],
 ['lewis','Lewis structures and the octet rule','lewis vale',{g:['lewisstructures','mode=lewis','Lewis Builder',1],v:[['CGmbd2YwflY',0]],s:['7.3']}],
 ['fc','Formal charge and resonance','fc reso',{g:['lewisstructures','mode=resonance','Resonance',1],v:[['-WH0D2cWcJc',0]],s:['7.4']}],
 ['shape','Shapes and polarity','shape polar',{g:['lewisstructures','mode=geometry','VSEPR Shapes',1],v:[['wD3b-7J0Xy0',0],['0fzuzHnkPAc',0]],s:['7.6']}]]],
['hybrid','Hybrids & MO theory',0.23,[
 ['hyb','Hybridization, sigma and pi bonds','hyb sigpi',{g:['bondingtheories','mode=practice','Hybrid Workshop',0],v:[['Nb4z-SSwmb4',1094]],s:['8.2','8.3']}],
 ['mo','MO diagrams and bond order','mo',{g:['bondingtheories','mode=practice','MO Builder',0],v:[['r3IGajq0hD8',0]],s:['8.4']}]]],
['gases','Gases',-0.21,[
 ['laws','Gas laws','comb glaws ideal gmm press',{g:['gaslaws','quest=change','Changing Conditions',1],v:[['efgNeWjlsGY',0]],s:['9.2']}],
 ['mix','Gas mixtures and gas stoichiometry','dalton gasrx',{g:['gaslaws','quest=mix','Gas Mixtures',1],v:[['gpjC3C_zkoE',81],['VPY5E6j5ltM',0]],s:['9.3']}],
 ['speed','KMT, molecular speeds and real gases','kmt speed real',{g:['gaslaws','quest=speed','Speed & Real Gases',1],v:[['qcuMu3m77Yw',651]],s:['9.5','9.6']}]]]];

/* Left out of the check, listed as extra practice (approved): review topics outside the 11. */
exports.extra={'1A':[
 ['Intermolecular forces and boiling points','IMF','','10.1'],
 ['Phase changes, vapor pressure and phase diagrams','IMF','mode=curve','10.3'],
 ['Solids and unit cells','solids','','10.6'],
 ['Colligative properties','IMF','mode=solutions','11.4']],'3A':[]};
/* sort keys that are not in the check: 1A liquids, solids and colligative topics; heating curves go with them */
exports.skip={'3A':[],'1A':['imf','vap','curve','pdiag','solid','cell','raoult','fpbp','osmo']};
/* single questions left out by hand, as bank topic:sort key (these four 3A questions are about forces between ions, not "ionic or molecular?") */
exports.drop={'3A':['matter:ctype'],'1A':[679]}; /* 1A-679: a screen reader cannot tell its four drawings apart */
/* sort keys whose bank topic sends them somewhere else than the key alone would */
exports.move={'1A':{'atoms:part':'composition.mole','atoms:matter':'measure.matter','atoms:elec':'reactions.water','atoms:vale':'bonding.lewis'},'3A':{'reactions:elec':'solutions.sol'}};
