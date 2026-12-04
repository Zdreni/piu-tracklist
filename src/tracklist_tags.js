"use strict";


// const BGA = "#bga"

const BRACKETS = "#brackets"
const BRACKETS_PLUS = "#brackets.plus"
const TRIPLES = "#triples"
const ROLLING_BRACKETS = "#rolling_brackets"
const RUNS_AS_BRACKETS = "#runs_as_brackets"

const DRILLS = "#drills"
const DRILLS_PLUS = "#drills.plus"

const JACKS = "#jacks"
const JACKS_PLUS = "#jacks.plus"

const FOOTSWITCHES = "#footswitches"
const FOOTSWITCHES_PLUS = "#footswitches.plus"

const TIGHT_HOLDS = "#tight_holds"  // where holds start close to each other

const BRUTEFORCE = "#bruteforce"

const TWISTS = "#twists"
const TWISTS_HDB = "#twists.hdb"
const TWISTS_HDB_QUAD = "#twists.hdb.quad"
const TWISTS_PLUS = "#twists.plus"
const TWISTS_BACK = "#twists.back"
const TWISTS_SIDE = "#twists.side"

const STEP_HOLD = "#step_hold"
const JUMPS = "#jumps"
const WIDE_RUNS = "#wide_runs"
const WIDE_RUNS_PLUS = "#wide_runs.plus"
const STAIRS = "#stairs"

const STAMINA = "#stamina"
const STAMINA_PLUS = "#stamina.plus"

const STRETCH = "#stretch"

const NAKAKA = "#nakaka (velocity gimmicks & step-hold twists)"

const EXOTIC_HANDS = "#exotic.hands"
const EXOTIC_CENTRALHOLD = "#exotic.central_hold"
const EXOTIC_TURN_AROUND = "#exotic.turn_around"
const EXOTIC_ONELEG = "#exotic.oneleg"
const EXOTIC_BLUE_YELLOW = "#exotic.blue_yellow"

const SLOWDOWN = "#slowdown"
const SLOWDOWN_PLUS = "#slowdown.plus"

const GIMMICKS_VANISH = "#gimmicks (vanish)"
const GIMMICKS_STOPS = "#gimmicks.stops"
const GIMMICKS_VELOCITY = "#gimmicks.velocity"
const GIMMICKS_BLINKING = "#gimmicks.blinking"
const MEMORIZE = "#memorize"



import { FindSharedChartsByDescr } from './tracklist.js'
import { GetSharedChartNote, UpdateSharedChartNote } from './tracklist_notes.js'
import { ApplyPhoenixTitles } from './tracklist_tags_titles_phoenix.js'
import { ApplyPhoenix2Titles } from './tracklist_tags_titles_phoenix2.js'


function AddChartSimpleTags( sharedChart, tagStr )
{
	var prevStr = GetSharedChartNote( sharedChart, 'tags' );
	if( prevStr === undefined )
		prevStr = "";
	else
		prevStr += " ";

	UpdateSharedChartNote( sharedChart, 'tags', prevStr + tagStr );
}

function AddSimpleTags( tracklist, tagStr, chartsDescr )
{
	for( const sharedChart of FindSharedChartsByDescr( tracklist, chartsDescr ) )
		AddChartSimpleTags( sharedChart, tagStr );
}


function ConvertAllTagsToInfo( tracklist )
{
	for( var t of Object.values( tracklist ) )
		for( var sharedChart of Object.values( t.charts ) )
			if( sharedChart.notes )
				for( var note of sharedChart.notes )
					if( note['kind'] === 'tags' )
						note['kind'] = 'info';
}


export function ApplyTags( tracklist )
{
	function T( charts, ...tags )
	{
		AddSimpleTags( tracklist, tags.join(" "), charts );
	}


	T('17__1948  S18/S21/D24',  JACKS)


	//not on Phoenix:  T('0D__2006_Love_Song  S15',  SLOWDOWN)


	//T('16__1949  ',  )


	//T('14__1950  ',  )


	T('18__404_New_Era  D20',  WIDE_RUNS)


	T('17__4nt  S22/D24',  BRACKETS)


	T('16__8_6  S16/D18/S20/D21',  NAKAKA)

	T('16__8_6__FULL  S15',  STEP_HOLD)
	T('16__8_6__FULL  S21/D23',  NAKAKA)


	T('15__A_Site_De_La_Rue  S17/S20/D20/D24',  GIMMICKS_BLINKING)


	T('17__About_the_Universe  S21',  TWISTS)
	T('17__About_the_Universe  D24',  BRACKETS_PLUS)


	T('13__Accident  S18',  GIMMICKS_VELOCITY, SLOWDOWN)
	T('13__Accident  D20',  SLOWDOWN)


	//T('14__Achluoias  ',  )


	//T('15__Acquaintance  ',  )


	//T('15__Acquaintance__FULL  ',  )


	T('17__Acquire  S17',  FOOTSWITCHES, TWISTS_BACK)
	T('17__Acquire  D19',  BRACKETS)
	T('17__Acquire  S20',  TWISTS_BACK, BRACKETS)


	//T('14__Across_the_Ocean  ',  )


	//T('16__Adios  ',  )


	//T('16__Adrenaline_Blaster  ',  )


	//T('16__After_a_Thousand_Years  ',  )


	T('17__After_Like  S18',  TWISTS, FOOTSWITCHES)


	//T('14__Ai_Yurete  ',  )


	T('17__Airplane  S17',  TWISTS, STAIRS)
	T('17__Airplane  D18',  WIDE_RUNS)


	T('17__Alice_in_Misanthrope  S20/D21/S22',  BRACKETS)
	T('17__Alice_in_Misanthrope  S22',  GIMMICKS_BLINKING)


	T('17__ALiVE  S18/S22',  BRACKETS);
	T('17__ALiVE  D21',  BRACKETS_PLUS);


	T('05__All_I_Want_For_Xmas  S17',  TWISTS)


	T('11__Allegro_Con_Fuoco  S17',  TWISTS)


	//T('16__Allegro_Con_Fuoco__FULL  ',  )


	T('15__Allegro_Furioso  S18',  TWISTS_BACK)
	T('15__Allegro_Furioso  S20',  JACKS)


	T('14__Allegro_Piu_Mosso  S17',  TWISTS, FOOTSWITCHES)
	T('14__Allegro_Piu_Mosso  S19',  TWISTS, BRACKETS)
	T('14__Allegro_Piu_Mosso  D19',  WIDE_RUNS)


	T('17__Alone  S17',  TWISTS)
	T('17__Alone  D18',  WIDE_RUNS, TWISTS)


	T('17__Altale  S18/S21/D23',  BRACKETS)


	//T('14__Amai_Yuuwaku_Dangerous  ',  )


	T('17__Amor_Fati  S18',  STEP_HOLD, TRIPLES)
	T('17__Amor_Fati  S21/D23',  STEP_HOLD)
	T('17__Amor_Fati  D23',  BRACKETS, WIDE_RUNS)


	//not on Phoenix:  T('14__Amphitryon  D21',  SLOWDOWN)
	T('14__Amphitryon  D21',  TWISTS_BACK, WIDE_RUNS, STAMINA)


	T('15__Anguished_Unmaking  S18',  TWISTS)
	T('15__Anguished_Unmaking  D22',  BRACKETS, WIDE_RUNS)


	T('14__Annihilator_Method  S19',  TWISTS)


	T('18__Antique_Serenade  S18',  TWISTS)
	T('18__Antique_Serenade  S21',  BRACKETS_PLUS)


	//T('17__Appassionata  ',  )


	T('17__Aragami  S17',  TWISTS)
	T('17__Aragami  S22',  DRILLS)


	//not on Phoenix:  T('0D__Arch_of_Darkness  S15',  SLOWDOWN)
	//not on Phoenix:  T('0D__Arch_of_Darkness  S17',  GIMMICKS_VELOCITY)
	T('0D__Arch_of_Darkness  S17',  JUMPS)


	T('10__Arirang  D15',  WIDE_RUNS_PLUS)
	T('10__Arirang  S19/S22',  TWISTS)
	T('10__Arirang  S22',  JACKS)
	T('10__Arirang  D22',  WIDE_RUNS)


	T('15__Arcana_Force  S20',  TWISTS)


	T('18__Assault_Taxi  S18',  TWISTS)


	T('15__Asterios_ReEntry  S17/S19',  TWISTS)
	T('15__Asterios_ReEntry  D22',  TWISTS_BACK)


	//T('17__Athenas_Shield  ',  )


	//T('17__Autumn_Break  ',  )


	T('14__Avalanche  D19.Phoenix',  WIDE_RUNS, EXOTIC_BLUE_YELLOW)


	//T('14__Avalanquiem  ',  )


	//not on Phoenix: T('15__Awakening  S19',  SLOWDOWN)
	T('15__Awakening  S19',  TWISTS, BRACKETS)
	T('15__Awakening  D20',  TWISTS_BACK)
	T('15__Awakening  D24',  BRACKETS_PLUS, SLOWDOWN)


	//T('14__B2  ',  )


	T('10__B_P_Classic_Remix  S14',  TWISTS)
	T('10__B_P_Classic_Remix  D15',  WIDE_RUNS)


	T('18__B3  S20',  TWISTS)
	T('18__B3  D21',  TWISTS_HDB_QUAD)


	T('14__Bad_Apple  D11',  WIDE_RUNS)
	T('14__Bad_Apple  S15',  MEMORIZE, GIMMICKS_STOPS)
	T('14__Bad_Apple  S17',  TWISTS)
	T('14__Bad_Apple  D18',  TWISTS)
	T('14__Bad_Apple  S19/D20',  TWISTS_BACK)
	T('14__Bad_Apple  D20',  STEP_HOLD)


	T('14__Bad_Apple__FULL  S14/S17',  TWISTS)


	//T('14__Bad_End_Night  ',  )


	T('18__Bamboo  S17/S19',  GIMMICKS_VELOCITY)


	T('18__Bang_Bang  S21',  TWISTS, BRACKETS)
	T('18__Bang_Bang  D20',  TWISTS_HDB_QUAD)


	//not on Phoenix:  T('0D__Banya_P_Classic_Remix  D16',  SLOWDOWN)


	//T('15__Bang_Bang_Bang  ',  )


	//T('15__Bang_Bang_Bang__FULL  ',  )


	T('0E__BanYa_P_Guitar_Remix  S22/D24',  SLOWDOWN)


	//T('14__Bar_Bar_Bar  ',  )


	//T('14__Bar_Bar_Bar__FULL  ',  )


	T('17__Barbers_Madness  S18',  DRILLS)
	T('17__Barbers_Madness  D23',  BRACKETS)


	T('13__Baroque_Virus  S10/D18',  TWISTS)
	T('13__Baroque_Virus  D18/D20',  WIDE_RUNS)
	T('13__Baroque_Virus  D20',  TWISTS_BACK)

	//not on Phoenix: T('16__Baroque_Virus__FULL  S15',  GIMMICKS_VELOCITY)
	T('16__Baroque_Virus__FULL  S15',  STEP_HOLD)

	//T('17__Battle_No_1  ',  )


	//T('16__BBoom_BBoom  ',  )


	//T('16__BBoom_BBoom__FULL  ',  )


	T('0C__Beat_of_the_War_2  D15',  WIDE_RUNS)
	T('0C__Beat_of_the_War_2  S21',  FOOTSWITCHES_PLUS)


	//T('0E__Beat_the_Ghost  S20',  BRUTEFORCE)
	//not on Phoenix: T('0E__Beat_the_Ghost  S20',  SLOWDOWN)


	//T('15__Beautiful  ',  )


	T('17__Beautiful_Liar  D18',  WIDE_RUNS, BRACKETS)


	T('17__Becouse_of_You  D20',  STAMINA)
	T('17__Becouse_of_You  D22',  BRACKETS)


	T('15__Bedlam  D20',  WIDE_RUNS)
	T('15__Bedlam  D24',  BRACKETS)


	T('08__Bee  D15',  TWISTS, WIDE_RUNS)


	//T('14__Beethoven_Influenza  ',  )


	T('05__Beethoven_Virus  S16',  TWISTS)
	T('05__Beethoven_Virus  S17',  EXOTIC_TURN_AROUND)


	T('0D__Bemera  S17',  JACKS)
	T('0D__Bemera  D18',  TWISTS_BACK)


	T('10__Bemera__SHORT  S15',  TWISTS_BACK)
	T('10__Bemera__SHORT  S22',  JACKS)


	T('04__Betrayer  S16',  TWISTS)
	T('04__Betrayer  D17',  TWISTS_BACK)


	//T('17__Big_Daddy  ',  )


	T('17__Binary_Star  S20',  TWISTS, DRILLS)
	T('17__Binary_Star  D23',  STAMINA)


	//T('16__Black_Cat  ',  )


	T('15__Black_Dragon  D19',  TWISTS_BACK)
	T('15__Black_Dragon  S21',  TWISTS)


	//T('16__Black_Swan  ',  )


	//T('14__Blaze_Emotion_Band_version  ',  )


	T('0A__Blazing  S17',  TWISTS)
	T('0A__Blazing  S20',  TWISTS_PLUS)


	T('18__Blazor  S15',  TWISTS)
	T('18__Blazor  S20',  TWISTS)


	T('17__Bluish_Rose  S20',  TWISTS)


	T('17__Boca  D19',  BRACKETS)
	T('17__Boca  S21/D23',  BRACKETS, JUMPS)
	T('17__Boca  D23',  WIDE_RUNS)


	//T('16__Bon_Bon_Chocolat  ',  )


	//T('15__Boombayah  ',  )


	//T('15__Boombayah__FULL  ',  )


	//T('16__Boomerang  ',  )


	//T('16__Boong_Boong  ',  )


	T('17__Booom  S17',  TWISTS, BRACKETS)
	T('17__Booom  S20',  TWISTS)


	T('16__Brain_Power  D20',  GIMMICKS_BLINKING)


	T('14__Break_It_Down  S16/D17',  EXOTIC_CENTRALHOLD)
	T('14__Break_It_Down  D21',  MEMORIZE, GIMMICKS_STOPS)


	T('15__Break_Out  D20',  BRACKETS)


	//T('17__Break_Through_Myself  ',  )


	T('15__Bring_Back_the_Beat  S12',  TWISTS)
	T('15__Bring_Back_the_Beat  S19',  TWISTS)
	T('15__Bring_Back_the_Beat  D19',  TWISTS, WIDE_RUNS)


	//T('16__Broken_Karma  ',  )


	//T('16__Brown_Sky  ',  )


	T('15__BSPower_Explosion  D23',  DRILLS, BRACKETS)


	//T('17__Bubble  ',  )


	//not on Phoenix: T('0D__Bullfighters_Song  D22',  SLOWDOWN)
	T('0D__Bullfighters_Song  D22',  WIDE_RUNS)


	//T('16__Bungee_Fall_in_Love  ',  )


	//T('17__Burn_Out  ',  )


	T('18__Burning_SuperNova  D17',  WIDE_RUNS)
	T('18__Burning_SuperNova  S21',  BRACKETS)


	T('11__Butterfly  D17',  TWISTS_BACK)


	T('18__Call_Me_Back  S20',  BRACKETS)


	//T('14__Campanella  ',  )


	T('09__Can_Can  D22',  STRETCH)


	T('16__Can_Can_Orpheus  D18',  WIDE_RUNS)
	T('16__Can_Can_Orpheus  S21',  BRACKETS)

	T('16__Can_Can_Orpheus__SHORT  D15',  WIDE_RUNS_PLUS)


	T('18__Can_I_friend_you_on_Bassbook_lol  S19',  TWISTS_SIDE, JACKS, STAMINA)


	T('0F__Cannon_X_1  D15',  WIDE_RUNS)
	T('0F__Cannon_X_1  D15/S21',  TWISTS)


	T('0B__Canon_D  S20/S21',  TWISTS)
	T('0B__Canon_D  D23',  TWISTS_HDB_QUAD, WIDE_RUNS, STAMINA)


	T('0E__Caprice_of_Otada  S17',  TWISTS, FOOTSWITCHES)
	T('0E__Caprice_of_Otada  S19',  TWISTS_BACK)
	// not on phoenix T('0E__Caprice_of_Otada  S19',  SLOWDOWN)
	T('0E__Caprice_of_Otada  D22',  SLOWDOWN)


	T('16__Carmen_Bus  S21',  TWISTS, STAMINA)


	T('17__Catastrophe  S12',  TWISTS)


	T('17__Chaos_Again  S15/D17/S18',  GIMMICKS_VELOCITY)
	T('17__Chaos_Again  S21',  MEMORIZE, GIMMICKS_STOPS)


	//T('15__Chase_Me  ',  )


	//T('15__Chase_Me__FULL  ',  )


	T('18__Chess_and_Chase  S20',  TWISTS, BRACKETS)
	T('18__Chess_and_Chase  D22',  WIDE_RUNS, BRACKETS)


	T('09__Chicken_Wing  S17/S20/D22',  DRILLS)
	T('09__Chicken_Wing  D22',  BRACKETS)

	T('10__Chicken_Wing__SHORT  D15', WIDE_RUNS)


	T('0D__Chimera  S19',  SLOWDOWN)
	T('0D__Chimera  D22',  WIDE_RUNS)


	T('14__Chinese_Restaurant  D19',  WIDE_RUNS)
	//not on Phoenix: T('14__Chinese_Restaurant  S18/D19',  SLOWDOWN)


	//T('17__Chobit_Flavor  ',  )


	T('0F__Chopsticks_Challenge  S12',  TWISTS)
	T('0F__Chopsticks_Challenge  S17',  TWISTS)
	//not on Phoenix: T('0F__Chopsticks_Challenge  S17',  SLOWDOWN)

	T('0F__Chopsticks_Challenge__FULL  S17',  TWISTS)


	//T('15__Christmas_Memories  ',  )


	T('16__Clematis_Rapsodia  S18',  TWISTS)
	T('16__Clematis_Rapsodia  D19',  WIDE_RUNS)
	T('16__Clematis_Rapsodia  S22',  TWISTS)
	T('16__Clematis_Rapsodia  S22/D23',  BRACKETS)


	T('16__Club_Night  D18',  WIDE_RUNS)
	T('16__Club_Night  D21',  WIDE_RUNS, BRACKETS, ROLLING_BRACKETS, TWISTS_HDB_QUAD)
	T('16__Club_Night  S22',  BRACKETS, TWISTS)
	T('16__Club_Night  D23',  BRACKETS)


	T('15__Clue  S18',  TWISTS)
	T('15__Clue  D20',  TWISTS_BACK, GIMMICKS_VELOCITY)
	T('15__Clue  D21',  TWISTS_BACK, TWISTS_HDB_QUAD)


	T('17__Co5m1c_R4ilr0ad  S15/S18/D19/S21',  TWISTS)
	T('17__Co5m1c_R4ilr0ad  S21',  BRACKETS)
	T('17__Co5m1c_R4ilr0ad  S21/D22',  ROLLING_BRACKETS)


	//not on Phoenix:  T('08__Come_to_Me  S13',  penta jump at the end)
	T('08__Come_to_Me  S17',  MEMORIZE, GIMMICKS_STOPS)


	//T('16__Conflict  ',  )


	T('14__Cosmical_Rhythm  S17',  TWISTS)
	//not on Phoenix:  T('14__Cosmical_Rhythm  D19',  GIMMICKS_STOPS)
	T('14__Cosmical_Rhythm  D19',  WIDE_RUNS, TWISTS)


	T('18__Crash_Landing_Rendezvous  D17',  GIMMICKS_VELOCITY)
	T('18__Crash_Landing_Rendezvous  S22',  TWISTS, BRACKETS, STEP_HOLD, TRIPLES)


	//T('14__Creed_1st_Desire  ',  )


	//T('14__Creed_1st_Desire__FULL  ',  )


	T('17__Crimson_Hood  S24',  BRACKETS, EXOTIC_CENTRALHOLD)


	//T('15__Cross_Over  ',  )


	T('16__Cross_Ray  D14',  WIDE_RUNS)


	//T('16__Cross_Soul  ',  )


	T('15__Cross_Time  D22',  MEMORIZE, GIMMICKS_STOPS, TWISTS)


	T('16__Crossing_Delta  D14',  WIDE_RUNS)
	T('16__Crossing_Delta  S20',  TWISTS, BRACKETS)
	T('16__Crossing_Delta  D21/D23',  TWISTS_BACK)


	//T('17__Crush  ',  )


	T('07__Csikos_Post  D16',  WIDE_RUNS)


	T('17__Curiosity_Overdrive  S20',  BRACKETS)


	//T('16__Cutie_Song  ',  )


	//T('16__Cycling  ',  )


	T('16__Cygnus  D21',  WIDE_RUNS)


	T('18__Cynical  S21',  BRACKETS)


	//not on Phoenix: T('08__D_Gang  D15',  GIMMICKS_STOPS)


	T('07__Dance_With_Me  D18',  MEMORIZE, GIMMICKS_STOPS)


	//T('17__Dancing  ',  )


	T('16__Danger_n_Danger  S19',  TWISTS)
	T('16__Danger_n_Danger  D23',  TWISTS_BACK)


	T('17__Darkside_of_the_Mind  S14',  JACKS)
	T('17__Darkside_of_the_Mind  D25',  BRACKETS_PLUS)


	T('17__Dead_End  S21/D22/S23',  BRACKETS)


	T('15__Death_Moon  S19',  TWISTS, STAMINA)


	T('15__Death_Moon__SHORT  S22',  DRILLS)


	//T('17__Deca_Dance  ',  )


	T('16__Dement_After_Legend  S15',  JACKS)
	T('16__Dement_After_Legend  S21',  BRACKETS, DRILLS)


	T('17__Demon_of_Laplace  S20',  BRACKETS, EXOTIC_CENTRALHOLD)
	T('17__Demon_of_Laplace  D20',  TWISTS)


	//T('16__Desaparecer  ',  )


	T('10__Destination  D15/D20',  WIDE_RUNS)
	T('10__Destination  D15/S17/D20',  TWISTS)
	T('10__Destination  D20',  STRETCH, JACKS)


	T('17__Destr0yer  S22',  BRACKETS)


	T('16__Destrucimate  D14',  WIDE_RUNS)
	T('16__Destrucimate  S19/S21',  BRACKETS)


	T('18__Die_Another_Day  D19',  WIDE_RUNS)
	T('18__Die_Another_Day  S20',  BRACKETS)


	T('18__Digitalis  S14',  TWISTS)
	T('18__Digitalis  D16',  WIDE_RUNS)
	T('18__Digitalis  S21',  TWISTS)


	T('0A__Dignity  D17',  WIDE_RUNS_PLUS)
	T('0A__Dignity  D20',  WIDE_RUNS)


	//T('17__Discord  ',  )


	T('16__District_1  S19',  TWISTS)


	//not on Phoenix:  sudden stop T('0B__Dignity__FULL  D15',  GIMMICKS_STOPS)


	//T('17__District_V  ',  )


	T('18__Dizzy_Dance_Street_Light  S18',  TWISTS)
	T('18__Dizzy_Dance_Street_Light  D18',  TWISTS)
	T('18__Dizzy_Dance_Street_Light  S20',  TWISTS_BACK)


	T('0F__DJ_Otada  D22',  WIDE_RUNS)


	//T('17__Do_or_Die  ',  )


	T('18__Do_the_Dance  S20',  TWISTS)


	T('0D__Do_U_Know_That_Old_School  D21',  WIDE_RUNS)


	T('14__Dolly_Kiss  D21',  TWISTS_BACK, WIDE_RUNS)


	//T('15__Donatello  ',  )


	T('17__Doof_Senc  S21/S23/D23/D25',  BRACKETS)


	//T('17__Doppelganger  ',  )


	T('07__Dr_M  D18',  WIDE_RUNS)


	T('12__Dream_to_Nightmare  S19',  DRILLS)
	//not on Phoenix: T('12__Dream_to_Nightmare  S19',  SLOWDOWN)
	T('12__Dream_to_Nightmare  D23',  BRACKETS, STRETCH, TWISTS)
	//not on Phoenix: T('12__Dream_to_Nightmare  D23',  SLOWDOWN)


	T('18__Dreamchasers  D20',  TWISTS_HDB_QUAD, TWISTS_BACK)


	T('18__Drop_Frontier  D18',  WIDE_RUNS)


	T('16__Dual_Racing_RED_vs_BLUE  D19',  WIDE_RUNS)
	T('16__Dual_Racing_RED_vs_BLUE  S20',  BRACKETS, TWISTS)


	T('17__Duel  D14',  TWISTS)
	T('17__Duel  S18',  TWISTS)
	T('17__Duel  S21',  TWISTS_BACK)


	T('17__Duel__SHORT  S19',  TWISTS, STAIRS)
	T('17__Duel__SHORT  S21',  TWISTS_PLUS)


	//T('17__E_O_N  ',  )


	T('18__Eagle_Strike  S17',  TWISTS)
	T('18__Eagle_Strike  S19',  TWISTS)
	T('18__Eagle_Strike  S21',  TWISTS_PLUS, STAMINA)


	//T('17__Earendel  ',  )


	T('18__Elevate  S21',  BRACKETS, TRIPLES)


	//T('17__Eleven  ',  )


	//T('14__Elvis  ',  )


	//T('14__Elysium  ',  )


	T('17__Etude_Op_10_4  D18',  STAMINA)


	T('13__Elise  S18',  TWISTS, DRILLS)


	T('17__Emomomo  D21',  WIDE_RUNS, TWISTS, STEP_HOLD)


	T('07__Emperor  S16',  TWISTS, BRACKETS)


	//T('15__Energetic  ',  )


	T('17__Energy_Synergy_Matrix  D22',  BRACKETS, TWISTS_HDB_QUAD)


	//T('14__Enhanced_Reality  ',  )


	T('18__Enjoy_the_Show  S18',  STAMINA)
	T('18__Enjoy_the_Show  S21',  TWISTS_SIDE, GIMMICKS_BLINKING, STAMINA)


	T('18__Ercitite  D19',  TWISTS)
	T('18__Ercitite  S21',  BRACKETS, ROLLING_BRACKETS)


	//T('16__Errorcode_0  ',  )


	T('15__Escape  S21',  DRILLS)


	//T('17__ESP  ',  )


	T('17__Eternal_Universe  S23/D23',  BRACKETS)


	T('17__Euphorianic  S19',  NAKAKA)
	T('17__Euphorianic  D21',  WIDE_RUNS)
	T('17__Euphorianic  D23',  SLOWDOWN, TWISTS, WIDE_RUNS)


	//T('17__Euphorianic__SHORT  ',  )


	T('11__Everybody_Got_2_Know  S21',  MEMORIZE, GIMMICKS_STOPS)


	T('02__Extravaganza  D15/D21',  WIDE_RUNS)
	T('02__Extravaganza  D18',  WIDE_RUNS_PLUS, JUMPS)
	T('02__Extravaganza  S19/D21',  DRILLS)


	T('10__Extravaganza__SHORT  S16',  TWISTS)
	T('10__Extravaganza__SHORT  D16',  WIDE_RUNS)


	T('17__Extreme_Music_School_1st_period  D25',  BRACKETS_PLUS)


	//T('17__Extreme_Music_School_2nd_period  ',  )


	//T('16__F_r_iend  ',  )


	T('15__Fallen_Angel  S19',  TWISTS_PLUS)
	T('15__Fallen_Angel  D21',  WIDE_RUNS)


	T('18__Falling_Stars  S17',  SLOWDOWN)


	T('0E__Faster_Z  D21',  TWISTS_BACK)


	T('14__Feel_My_Happiness  D21', BRACKETS_PLUS)


	T('17__Festival_of_Death_Moon  S18',  TWISTS, STEP_HOLD)
	T('17__Festival_of_Death_Moon  D19',  WIDE_RUNS, STEP_HOLD)


	T('02__Final_Audition  S18.Phoenix',  TWISTS)
	T('02__Final_Audition  S19',  FOOTSWITCHES_PLUS)
	T('02__Final_Audition  D19',  TWISTS, WIDE_RUNS)


	T('03__Final_Audition_2  S18/D20',  TWISTS_PLUS)
	T('03__Final_Audition_2  D18',  TWISTS, WIDE_RUNS)


	T('0A__Final_Audition_3_U_F  D18/D19',  TWISTS)


	//not on Phoenix: T('0D__Final_Audition_ep_2_1  S19',  gimmick stop)
	T('0D__Final_Audition_ep_2_1  S19/S21',  TWISTS_SIDE)
	T('0D__Final_Audition_ep_2_1  S22/D22.Phoenix',  TWISTS)


	T('0D__Final_Audition_ep_2_2  S21',  TWISTS)


	//not on Phoenix: T('0F__Final_Audition_ep_2_X  D21',  SLOWDOWN)
	T('0F__Final_Audition_ep_2_X  D21',  WIDE_RUNS)
	T('0F__Final_Audition_ep_2_X  D24',  RUNS_AS_BRACKETS)


	T('16__Fire_Noodle_Challenge  S15',  TWISTS)


	T('16__Fires_of_Destiny  D18',  EXOTIC_BLUE_YELLOW)
	T('16__Fires_of_Destiny  S20',  TWISTS)


	T('17__Flavor_Step  S18',  TWISTS)
	T('17__Flavor_Step  S21',  TWISTS, BRACKETS)
	T('17__Flavor_Step  D22',  TWISTS, WIDE_RUNS)


	T('13__Flew_Far_Faster  D24',  WIDE_RUNS)


	//T('17__Flvsh_Out  ',  )


	T('16__Fly_High  S18/S20',  TWISTS_SIDE)
	T('16__Fly_High  D21',  BRACKETS)


	//T('14__Flying_Duck  ',  )


	T('13__Follow_Me  S14',  EXOTIC_CENTRALHOLD)


	T('14__Force_of_Ra  S19',  TWISTS)


	T('16__Forgotten_Vampire  D20',  TWISTS_BACK)


	//T('14__Four_Seasons_of_Loneliness  ',  )


	//T('14__Four_Seasons_of_Loneliness__FULL  ',  )


	//T('17__Fracture_Temporelle  ',  )


	T('03__Free_Style  D15',  STRETCH, WIDE_RUNS)


	T('18__Freedom_Dive  S17',  JACKS)
	T('18__Freedom_Dive  D18',  JACKS)


	//T('16__Full_Moon  ',  )


	//T('16__Full_Moon__FULL  ',  )


	T('15__Further  S22',  BRACKETS, DRILLS)


	//T('18__Galactic_Metronome  ',  )


	T('18__Galactic_Terminus  S18',  TWISTS)
	T('18__Galactic_Terminus  S20',  TWISTS, BRACKETS, TRIPLES)


	T('17__Galaxy_Collapse  S19',  JUMPS, GIMMICKS_VELOCITY)
	T('17__Galaxy_Collapse  D20',  TWISTS)
	T('17__Galaxy_Collapse  S22/D24',  BRACKETS_PLUS)


	//T('15__Gargoyle__FULL  ',  )


	//T('16__Gashina  ',  )


	//T('16__Gashina__FULL  ',  )


	T('10__Get_Up_and_Go  S17',  TWISTS)
	T('10__Get_Up_and_Go  D19',  WIDE_RUNS)


	T('18__Ghost_Bloody_Train  S18',  DRILLS)


	//T('17__Ghroth  ',  )


	//T('17__Ghroth__SHORT  ',  )


	T('17__Giselle  S12',  TWISTS)


	T('17__Glimmer_Gleam  S18/D19',  TWISTS)
	T('17__Glimmer_Gleam  S21',  BRACKETS, EXOTIC_CENTRALHOLD)
	T('17__Glimmer_Gleam  D23',  BRACKETS_PLUS)


	T('16__Gloria  S20/D21',  DRILLS, BRACKETS)
	T('16__Gloria  D21',  SLOWDOWN)


	T('15__God_Mode  S18',  TWISTS, FOOTSWITCHES)
	T('15__God_Mode  S20',  TWISTS)


	T('16__God_Mode_2_0  D22',  TWISTS)


	//T('16__Good_Bye  ',  )


	//T('16__Good_Bye__FULL  ',  )


	//T('15__Good_Night  ',  )


	//T('16__Good_Night__FULL  ',  )


	T('15__Gothique_Resonance  D13',  TWISTS_BACK)
	T('15__Gothique_Resonance  S18',  STAMINA)
	T('15__Gothique_Resonance  S20/D20',  TWISTS_SIDE)


	T('17__Goodbounce  S20',  BRACKETS)


	T('17__Goodtek  S21',  BRACKETS, TWISTS)


	//T('15__Gotta_Be_You  ',  )


	//T('16__Gotta_Go  ',  )


	T('0E__Guitar_Man  D19',  WIDE_RUNS)


	T('0D__Gun_Rock  S20',  TRIPLES, JUMPS)
	T('0D__Gun_Rock  D18',  DRILLS)


	T('17__Halcyon  S22',  TWISTS)


	T('17__Halloween_Party_Multiverse  S18',  TWISTS)
	T('17__Halloween_Party_Multiverse  S20',  TWISTS, STEP_HOLD)
	T('17__Halloween_Party_Multiverse  D22',  TWISTS_HDB, SLOWDOWN)


	T('17__Halloween_Party_Multiverse__SHORT  D18/S19',  TWISTS)


	//T('16__Hann_Alone  ',  )


	//T('16__Hann_Alone__FULL  ',  )


	//not on Phoenix: T('12__Hardkore_of_the_North  S22',  SLOWDOWN)
	T('12__Hardkore_of_the_North  S22',  TWISTS)
	T('12__Hardkore_of_the_North  D22',  WIDE_RUNS)


	T('16__Harmagedon  D24',  BRACKETS)


	//T('14__Hate_Dont_Hate  ',  )


	T('16__Headless_Chicken  S19',  TWISTS_BACK, TWISTS_PLUS)
	T('16__Headless_Chicken  S21',  FOOTSWITCHES_PLUS)
	T('16__Headless_Chicken  D21',  TWISTS_BACK, WIDE_RUNS)


	//T('15__Heart_Attack  ',  )


	T('16__Heart_Rabbit_Coaster  S21',  JUMPS)


	//T('14__Heavy_Rotation  ',  )


	//T('14__Heavy_Rotation__SHORT  ',  )


	T('17__Heliosphere  S23/D23',  STAMINA)

	
	T('15__Helix  S18/S19/D19',  TWISTS)
	T('15__Helix  D19',  WIDE_RUNS)


	//not on Phoenix: T('15__Hellfire  S22',  SLOWDOWN)
	T('15__Hellfire  S22',  TWISTS, BRACKETS)
	T('15__Hellfire  D23',  TWISTS_BACK)


	T('08__Hello  D18',  WIDE_RUNS)


	T('10__Hello_William  S19',  TWISTS_SIDE)


	//T('14__Her  ',  )


	//T('17__Hercules  ',  )


	T('14__Hestia  S19',  TWISTS, STAMINA)


	//not on Phoenix: T('15__Hey_U  D16',  GIMMICKS) sudden arrow appearing
	T('15__Hey_U  D16',  JUMPS)


	T('0B__Hi_Bi  D21.Phoenix2',  WIDE_RUNS, STAMINA)


	T('0E__Higgledy_Piggledy  S20',  TWISTS)
	T('0E__Higgledy_Piggledy  D20',  TWISTS, WIDE_RUNS)


	T('17__Highway_Chaser  S20',  TWISTS)


	//T('16__Hit  ',  )


	//T('14__Houkago_Stride  ',  )


	T('15__HTTP  D13/D19',  WIDE_RUNS)
	T('15__HTTP  S21',  BRACKETS, ROLLING_BRACKETS)


	//T('17__Human_Extinction  ',  )


	T('17__Hymn_of_Golden_Glory  D25',  BRACKETS)

	T('17__Hymn_of_Golden_Glory__SHORT  S15',  JUMPS)
	T('17__Hymn_of_Golden_Glory__SHORT  S23',  DRILLS)


	T('15__Hyperion  D20',  STAMINA)


	T('15__Hyperion__SHORT  D21',  TWISTS_BACK)


	T('17__Horang_Pungryuga  S19',  STAMINA, TWISTS)
	T('17__Horang_Pungryuga  D24',  STAMINA_PLUS)


	T('16__Houseplan  D19',  TWISTS)


	T('11__Hungarian_Dance_V  S17',  TWISTS)
	T('11__Hungarian_Dance_V  S18',  TWISTS_BACK, DRILLS)
	T('11__Hungarian_Dance_V  D21',  BRACKETS, WIDE_RUNS)


	//T('15__Hush  ',  )


	//T('15__Hush__FULL  ',  )


	T('14__Hyacinth  D20',  BRACKETS)


	T('14__Hypercube  S15',  FOOTSWITCHES, EXOTIC_ONELEG)
	T('14__Hypercube  S17',  TWISTS)
	T('14__Hypercube  D19',  TWISTS_BACK)


	T('13__Hypnosis_SynthWulf_Mix  S13',  TWISTS)
	T('13__Hypnosis_SynthWulf_Mix  D15',  TWISTS_BACK)
	//not on Phoenix: T('13__Hypnosis_SynthWulf_Mix  S17',  GIMMICKS)  jumps with pause
	T('13__Hypnosis_SynthWulf_Mix  D19',  BRACKETS)
	//not on Phoenix: T('13__Hypnosis_SynthWulf_Mix  D22',  GIMMICKS_VELOCITY)
	T('13__Hypnosis_SynthWulf_Mix  D22',  JACKS, WIDE_RUNS, TWISTS, BRACKETS)


	T('18__I_Dont_Care  S21',  TWISTS)


	T('16__I_Want_U  S17',  TWISTS, STAMINA)
	T('16__I_Want_U  S20',  TWISTS)


	T('16__I_Want_U__SHORT  S19',  STAMINA, TWISTS_PLUS)
	T('16__I_Want_U__SHORT  D21',  TWISTS_BACK)


	//not on Phoenix: T('16__Ice_of_Death  S17',  GIMMICKS)
	T('16__Ice_of_Death  S20',  TWISTS, GIMMICKS_BLINKING)


	T('14__Idealized_Romance  S18',  TWISTS)
	//not on Phoenix:  T('14__Idealized_Romance  D18',  SLOWDOWN)
	T('14__Idealized_Romance  D18',  WIDE_RUNS)


	T('13__Ignis_Fatuus  D18',  STRETCH)
	T('13__Ignis_Fatuus  D18/D23',  WIDE_RUNS)
	T('13__Ignis_Fatuus  S19',  TWISTS)


	//T('16__Im_So_Sick  ',  )


	//T('16__Im_So_Sick__FULL  ',  )


	//T('14__Im_Sorry  ',  )


	T('17__Imaginarized_City  D18',  TWISTS_HDB)
	T('17__Imaginarized_City  S19',  TWISTS_SIDE)


	T('16__Imagination  D16/S19/D21',  TWISTS_BACK)
	T('16__Imagination  S18',  EXOTIC_CENTRALHOLD)
	T('16__Imagination  S19',  DRILLS)
	T('16__Imagination  D21',  WIDE_RUNS, DRILLS)


	T('17__Imperium  S14/S18',  JACKS)
	T('17__Imperium  D20',  DRILLS)


	T('14__Imprinting  D16/D22/D24',  TWISTS_BACK)


	T('16__Indestructible  D15',  TWISTS_BACK)
	T('16__Indestructible  S19',  TWISTS)
	T('16__Indestructible  S22',  ROLLING_BRACKETS, TWISTS)
	// T('16__Indestructible  S22' - not on phoenix: GIMMICKS_BLINKING


	//T('14__Ineffective_Boss_Without_Power  ',  )


	T('18__Infinite_Energy_Overdoze  S18',  STAMINA)


	T('15__Infinity  S21/D23',  BRACKETS)


	T('17__Invasion  S13',  JUMPS)
	T('17__Invasion  S17',  BRACKETS)
	T('17__Invasion  D25',  BRACKETS_PLUS)


	T('16__Iolite_Sky  D20',  GIMMICKS_STOPS, MEMORIZE, BRACKETS)
	T('16__Iolite_Sky  D24',  ROLLING_BRACKETS)


	T('17__Irellia  D24',  BRACKETS)


	T('0B__J_Bong  D17',  WIDE_RUNS)
	//not on Phoenix: SLOWDOWN


	//T('15__Jackpot  ',  )


	T('16__Janus  D14',  TWISTS, WIDE_RUNS)
	T('16__Janus  D22',  TWISTS_BACK, STEP_HOLD, WIDE_RUNS)


	T('16__Jogging  S18',  STEP_HOLD, TWISTS_BACK)
	T('16__Jogging  D18',  TWISTS_BACK)
	T('16__Jogging  D22',  WIDE_RUNS_PLUS)


	T('11__Jonathans_Dream  D19',  TWISTS, WIDE_RUNS)


	T('17__Jupin  S19/S21',  STAMINA)
	T('17__Jupin  S23',  TWISTS)


	//T('17__Jupin__SHORT  ',  )


	//T('14__Just_Hold_On  ',  )


	//T('15__Just_Kiddin  ',  )


	T('14__Karyawisata  D17',  SLOWDOWN)


	T('15__Kasou_Shinja  D24',  TWISTS, STAMINA)


	//T('15__Kasou_Shinja__SHORT  ',  )


	//T('14__Katkoi  ',  )


	T('15__Keep_On  S21',  BRACKETS, TWISTS)


	T('15__Kill_Them  S18',  TWISTS)
	T('15__Kill_Them  D19',  TWISTS_HDB_QUAD)


	T('16__Kimchi_Fingers  S14',  EXOTIC_TURN_AROUND)
	T('16__Kimchi_Fingers  D17',  WIDE_RUNS)


	T('16__King_of_Sales  S21',  EXOTIC_HANDS)


	T('18__Kings_Tomb  D18',  JACKS)
	T('18__Kings_Tomb  S20',  BRUTEFORCE)


	T('16__Kokugen_Kairou_Labyrinth  D22',  DRILLS)


	//not on Phoenix:  T('0F__K_O_A_Alice_in_Wonderworld  S19',  GIMMICKS_STOPS)
	T('10__K_O_A_Alice_In_Wonderworld__SHORT  S16',  BRACKETS)


	T('17__Kugutsu  S18',  DRILLS)
	T('17__Kugutsu  S20',  BRACKETS)
	T('17__Kugutsu  D21',  DRILLS)
	T('17__Kugutsu  S25',  GIMMICKS_STOPS)


	T('18__L  S18',  TWISTS)
	T('18__L  D19',  TWISTS_HDB_QUAD)


	T('16__La_Cinquantaine  S22.Phoenix',  BRACKETS, TWISTS)
	T('16__La_Cinquantaine  D20',  TWISTS)


	T('17__Lacrimosa  S17',  TWISTS, JACKS)
	T('17__Lacrimosa  S20',  TWISTS, BRACKETS)


	T('12__Ladybug  S14',  TWISTS)


	//T('16__Lala  ',  )


	T('15__Last_Rebirth  D18',  JACKS)


	T('14__Latino_Virus  D13/D19',  WIDE_RUNS)


	T('15__Le_Grand_Bleu  S18/S20',  TWISTS)
	T('15__Le_Grand_Bleu  S20',  DRILLS, JACKS)


	T('16__Le_Grand_Rouge  S20',  TWISTS_PLUS, STAMINA)


	T('17__Le_Nozze_di_Figaro_Celebrazione_Remix  D18',  WIDE_RUNS)
	T('17__Le_Nozze_di_Figaro_Celebrazione_Remix  S20',  BRACKETS)


	T('14__Leakage_Voltage  S17',  BRACKETS, TWISTS)
	T('14__Leakage_Voltage  D18',  WIDE_RUNS, TWISTS)
	T('14__Leakage_Voltage  S21',  TWISTS)
	T('14__Leakage_Voltage  D23',  BRACKETS, TWISTS_BACK, WIDE_RUNS)


	//T('15__Leather  ',  )


	T('18__Legendary_Dominion  S16',  JACKS)


	T('16__Lepton_Strike  D17', WIDE_RUNS)
	T('16__Lepton_Strike  S19', TWISTS)
	//not on Phoenix: T('16__Lepton_Strike  S19', SLOWDOWN)
	T('16__Lepton_Strike  S21',  BRACKETS, TWISTS)


	T('16__Life_is_Piano  S16',  JACKS)
	T('16__Life_is_Piano  S19/D18/D21',  TWISTS)
	T('16__Life_is_Piano  D21',  WIDE_RUNS)


	T('14__Like_Me  S14',  EXOTIC_CENTRALHOLD)
	T('14__Like_Me  S19',  TWISTS_SIDE)
	T('14__Like_Me  D20',  TWISTS_HDB)


	//T('14__Limbo  ',  )


	//T('17__Little_Munchkin  ',  )


	T('17__Lohxia  S21',  BRACKETS, TWISTS)
	T('17__Lohxia  D22',  BRACKETS, ROLLING_BRACKETS)


	T('16__Loki  S20/D20/S21',  GIMMICKS_BLINKING)
	T('16__Loki  S20',  TWISTS)
	T('16__Loki  S21',  FOOTSWITCHES_PLUS)


	//T('14__Loner  ',  )


	T('07__Love_is_a_Danger_Zone  S17/S19',  TWISTS)
	T('07__Love_is_a_Danger_Zone  D17/D21',  WIDE_RUNS)


	T('0C__Love_is_a_Danger_Zone_2  S15',  TWISTS)


	T('0C__Love_is_a_Danger_Zone_2_DnG  S17.Phoenix',  TWISTS_SIDE)


	T('13__Love_is_a_Danger_Zone_Cranky_Mix  D16',  TWISTS)
	T('13__Love_is_a_Danger_Zone_Cranky_Mix  D20',  TWISTS_BACK, TWISTS_HDB_QUAD)
	T('13__Love_is_a_Danger_Zone_Cranky_Mix  S20/S21/D23',  TWISTS_BACK)


	T('0C__Love_is_a_Danger_Zone_try_to_B_P_M  D17/D23',  TWISTS_BACK)


	T('16__Love_Scenario  S17/D19',  MEMORIZE, GIMMICKS_STOPS)


	T('18__Love_Witch  D16',  TWISTS_HDB)


	T('13__Lucid  D23',  DRILLS, ROLLING_BRACKETS)


	T('17__Lucid_Dream  S21',  BRACKETS)
	T('17__Lucid_Dream  D20',  DRILLS)


	T('18__Lucky_Star  S20',  DRILLS)


	//T('16__Macaron_Day  ',  )


	T('14__Mad5cience  S20',  BRACKETS)


	//T('15__Magical_Vacation  ',  )


	//T('17__Mahika  ',  )


	T('07__Maria  S18',  TWISTS_BACK)
	T('07__Maria  D21',  TWISTS, WIDE_RUNS)


	T('14__Matador  D19',  STAMINA)
	T('14__Matador  S21',  TWISTS)
	T('14__Matador  D22',  TWISTS_HDB_QUAD, STAMINA)


	//T('15__Me_Gustas_Tu  ',  )


	//T('15__Me_Gustas_Tu__FULL  ',  )


	T('17__Megaheartz  D25',  BRACKETS_PLUS)


	//T('14__Melodia  ',  )


	T('13__Mental_Rider  D20',  TWISTS, WIDE_RUNS_PLUS)
	T('13__Mental_Rider  D22',  TWISTS_BACK)
	T('13__Mental_Rider  D24',  WIDE_RUNS)


	T('18__Mephitz  D18',  TWISTS_HDB)


	//T('16__Meteo5cience  ',  )


	T('14__Meteorize  S18',  BRACKETS, TWISTS)
	T('14__Meteorize  D19',  WIDE_RUNS)


	//T('17__Milk  ',  )


	T('14__Milky_Way_Galaxy  S18',  TWISTS)


	T('07__Miss_s_Story  S19',  MEMORIZE, GIMMICKS_STOPS, TWISTS, FOOTSWITCHES)
	T('07__Miss_s_Story  D19',  WIDE_RUNS, GIMMICKS_STOPS)


	T('10__Mission_Possible_Blowback  S19',  TWISTS)
	T('10__Mission_Possible_Blowback  D21',  WIDE_RUNS, TWISTS)


	T('14__Mitotsudaira  D19',  TWISTS_BACK, WIDE_RUNS)


	T('14__Moment_Day  S18',  TWISTS)
	T('14__Moment_Day  D23',  TWISTS)


	T('0A__Monkey_Fingers  S15/D17', EXOTIC_ONELEG)


	T('0E__Monkey_Fingers_2  D19',  EXOTIC_ONELEG)


	T('12__Monolith  D14',  WIDE_RUNS)
	T('12__Monolith  D22',  TWISTS_BACK)


	//T('15__Moon_Light_Dance  ',  )


	T('0C__Moonlight  S19/D21',  SLOWDOWN)


	T('10__Moonlight__SHORT  S19',  JACKS)


	T('16__Mopemope  S15',  GIMMICKS_VELOCITY)
	T('16__Mopemope  D19',  GIMMICKS_BLINKING, TWISTS_BACK)
	T('16__Mopemope  S21',  GIMMICKS_BLINKING)


	T('18__Morrighan  S18',  TWISTS)
	T('18__Morrighan  S20',  JACKS_PLUS)
	T('18__Morrighan  D20',  TWISTS_HDB)


	T('14__Move_That_Body  S17/D18',  TWISTS)
	T('14__Move_That_Body  D18',  WIDE_RUNS)
	T('14__Move_That_Body  S20',  TWISTS_PLUS)


	//T('14__Move_That_Body__FULL  ',  )


	//T('14__Move_That_Body__SHORT  ',  )


	T('04__Mr_Larpus  D16',  WIDE_RUNS)
	T('04__Mr_Larpus  S20',  DRILLS)


	//T('17__Murdoch  ',  )


	T('17__Murdoch_vs_Otada  D25',  SLOWDOWN)


	//T('17__Murdoch_vs_Otada__SHORT  ',  )


	T('0F__My_Dreams  S19',  TWISTS)
	T('0F__My_Dreams  D22',  WIDE_RUNS)


	T('17__Nade_Nade  S15/D16',  TWISTS)
	T('17__Nade_Nade  D24',  RUNS_AS_BRACKETS)


	T('03__Naissance  S21',  JUMPS)


	T('15__Nakakapagpabagabag  D16/S19/D20',  NAKAKA)


	T('11__Native  S17/D18/S20',  FOOTSWITCHES, JACKS)


	T('11__Necromancy  D23',  TWISTS_HDB_QUAD)


	//T('16__Nekkoya_Pick_Me  ',  )


	//T('16__Nekkoya_Pick_Me__FULL  ',  )


	T('14__Nemesis  D20',  TWISTS_HDB_QUAD)


	T('18__Nemonemo  D19',  BRACKETS)


	T('17__Neo_Catharsis  S22',  GIMMICKS_VELOCITY, SLOWDOWN)


	T('17__Neo_Catharsis__SHORT  D23',  BRACKETS)


	//T('17__New_Rose  ',  )


	// not on Phoenix: T('11__Night_Duty  D15/S17',  SLOWDOWN)
	T('11__Night_Duty  S17',  TWISTS, JUMPS)


	T('18__Nighttheater  S18',  TWISTS)
	T('18__Nighttheater  D19',  TWISTS_HDB)


	//T('16__Nihilism_Another_Ver  ',  )


	T('13__Nobody  S15/D17',  MEMORIZE, GIMMICKS_STOPS)


	T('14__NoNoNo  Sp15/Dp15',  MEMORIZE)


	//T('14__NoNoNo__FULL  ',  )


	T('17__Nostalgia  S20',  BRACKETS)


	//T('15__Number_Nine  ',  )


	//T('17__Nxde  ',  )


	//T('17__Nyan_turne  ',  )


	T('16__Nyarlathotep  S17',  TWISTS)
	T('16__Nyarlathotep  S18',  FOOTSWITCHES)
	T('16__Nyarlathotep  D17',  TWISTS_BACK)


	//T('16__Nyarlathotep__SHORT  ',  )


	T('16__Obelisque  S17',  TWISTS_BACK)


	T('16__Obliteration  S18',  DRILLS)
	T('16__Obliteration  D19',  WIDE_RUNS, TWISTS)


	//T('17__Odin  ',  )


	//T('14__On_and_On  ',  )


	//T('14__One  ',  )


	T('16__Orbit_Stabilizer  D21',  STAMINA)


	T('16__Over_the_Horizon  S17',  TWISTS)
	T('16__Over_the_Horizon  S20',  FOOTSWITCHES)


	T('11__Overblow  S20',  DRILLS)

	T('11__Overblow__SHORT  D17',  WIDE_RUNS)
	T('11__Overblow__SHORT  S18',  TWISTS)


	T('15__Overblow2  S18',  TWISTS)
	T('15__Overblow2  D19',  WIDE_RUNS)


	T('18__Overnight_Flower  D18',  TWISTS_HDB)


	T('07__Oy_Oy_Oy  S14',  FOOTSWITCHES)


	//T('14__Pandora  ',  )


	//T('17__Pandora  ',  )


	//T('14__Pandora__FULL  ',  )


	T('0C__Papa_Gonzales  D19',  WIDE_RUNS, STAMINA)


	T('16__Papasito  D18',  JUMPS, STRETCH)
	T('16__Papasito  D21',  FOOTSWITCHES)


	//T('16__Papasito__FULL  ',  )


	//T('14__Paradoxx  ',  )


	//T('16__Paradoxx__SHORT  ',  )


	T('13__Passacaglia  S19.Phoenix',  TWISTS)
	T('13__Passacaglia  D23',  GIMMICKS_VELOCITY, WIDE_RUNS)

	T('13__Passacaglia__SHORT  S17',  TWISTS_BACK)


	T('18__Passacaglia_II  S16',  GIMMICKS_VELOCITY)
	T('18__Passacaglia_II  D16',  GIMMICKS_VELOCITY)
	T('18__Passacaglia_II  S19',  GIMMICKS_VELOCITY)
	T('18__Passacaglia_II  D20',  GIMMICKS_VELOCITY)


	//T('15__Passing_Rider  ',  )


	//T('18__Pastry_mix  ',  )


	T('16__Paved_Garden  D14',  WIDE_RUNS)
	T('16__Paved_Garden  S19',  BRACKETS)
	T('16__Paved_Garden  D24',  BRACKETS, STEP_HOLD)


	T('16__Percent_X  S18',  TWISTS)
	T('16__Percent_X  D19',  WIDE_RUNS)
	T('16__Percent_X  S20',  TWISTS_BACK)


	//T('17__Perpetual  ',  )


	T('16__Phalanx_RS2018  D13',  JACKS, TWISTS_BACK)
	T('16__Phalanx_RS2018  S19',  TWISTS, BRACKETS)
	T('16__Phalanx_RS2018  D21',  BRACKETS)
	T('16__Phalanx_RS2018  S22/D24',  BRACKETS_PLUS)


	T('0C__Phantom  S18.Phoenix',  TWISTS, TRIPLES)
	T('0C__Phantom  S19',  TWISTS, SLOWDOWN)


	T('10__Phantom_Intermezzo  S16',  TWISTS_SIDE)
	T('10__Phantom_Intermezzo  S20',  TWISTS)


	T('17__Phoenix_Opening__SHORT  D20',  BRACKETS)


	//T('18__Physalis  ',  )


	//T('15__Pick_Me  ',  )


	//T('15__Pick_Me_season_2  ',  )


	T('11__Pine_Nut  S15',  TWISTS)
	T('11__Pine_Nut  D17/D23',  WIDE_RUNS)


	//T('17__Pirate  ',  )


	T('17__Pneumonoultramicroscopicsilicovolcanoconiosis  S19/D22',  NAKAKA)


	T('18__Point_Nemo  S15/S17/D19',  GIMMICKS_VELOCITY)


	//T('16__Point_Zero_2  ',  )


	//T('14__Point_Zero_One  ',  )


	T('16__Pop_Sequence  Sp18/Dp22',  MEMORIZE, GIMMICKS_STOPS)
	T('16__Pop_Sequence  D19',  JUMPS, TRIPLES, BRACKETS)


	T('13__Pop_the_Track  S18',  TWISTS)
	T('13__Pop_the_Track  D20',  WIDE_RUNS, TWISTS_HDB_QUAD, STAMINA)


	//T('17__Poppin_Shower  ',  )


	T('16__Poseidon  D16',  TWISTS_BACK)
	T('16__Poseidon  S21',  TWISTS, STAMINA)


	//T('16__Poseidon__SHORT  ',  )


	T('17__PRiMA_MATERiA  D17',  WIDE_RUNS)
	T('17__PRiMA_MATERiA  S21',  TWISTS, BRACKETS, STAMINA)


	//T('17__PRiMA_MATERiA__SHORT  ',  )


	T('14__Prime  S21/D21',  TWISTS_BACK)


	T('14__Prime_Opening__SHORT  D15',  JUMPS)


	T('15__Prime2_Opening__SHORT  S17',  TWISTS)


	//T('16__Prime_Time  ',  )


	T('18__Pull_me_up  S19',  STEP_HOLD)


	T('05__Pump_Jump  S15',  STAIRS)


	T('0A__Pump_Me_Amadeus  D15',  TWISTS, WIDE_RUNS)
	T('0A__Pump_Me_Amadeus  D19.Phoenix',  WIDE_RUNS)
	T('0A__Pump_Me_Amadeus  D24',  WIDE_RUNS_PLUS)


	T('10__Pumping_Jumping  S19',  TWISTS, BRUTEFORCE)
	T('10__Pumping_Jumping  D18',  WIDE_RUNS)


	T('0E__Pumptris_8bit  S16.XX',  TWISTS_SIDE)
	T('0E__Pumptris_8bit  S18',  TWISTS)


	T('10__Pumptris_8bit__SHORT  D22',  STRETCH)


	T('0E__Pumptris_Quattro  D20',  TWISTS)
	T('0E__Pumptris_Quattro  D22',  TWISTS_BACK, WIDE_RUNS)


	//T('18__Punishment_Restaurant  ',  )


	T('17__Pupa  S23',  BRACKETS, TWISTS)
	T('17__Pupa  D23',  BRACKETS)


	T('18__Quattuorux  D17',  WIDE_RUNS)


	//T('14__Que_Viva_La_Vida  ',  )


	T('14__Queen_of_the_Red  S18',  DRILLS, ROLLING_BRACKETS)


	//T('17__Queencard  ',  )


	T('17__R_I_P  S19',  BRACKETS, TWISTS)
	T('17__R_I_P  D21',  BRACKETS, STEP_HOLD)


	T('16__Rage_of_Fire  D17/D19',  WIDE_RUNS)
	T('16__Rage_of_Fire  S20',  TWISTS_PLUS)
	T('16__Rage_of_Fire  D22',  TWISTS)


	T('14__Ragnarok  S18',  TWISTS)


	T('15__Rave_til_the_Earth_End  S17',  FOOTSWITCHES)
	T('15__Rave_til_the_Earth_End  D18',  TWISTS, WIDE_RUNS)
	T('15__Rave_til_the_Earth_End  S19',  TWISTS)


	T('16__Re_End_of_a_Dream  S21',  BRACKETS, DRILLS)


	T('11__Reality  S15',  TWISTS)


	//T('15__Really_Really  ',  )


	T('14__Red_Snow  S19',  TWISTS)


	T('14__Red_Swan  D12',  STRETCH, TIGHT_HOLDS)
	T('14__Red_Swan  S18',  DRILLS, TRIPLES)
	T('14__Red_Swan  D20',  BRACKETS, DRILLS)
	T('14__Red_Swan  Dp20',  MEMORIZE, GIMMICKS_STOPS)
	T('14__Red_Swan  D22',  BRACKETS, STRETCH)


	T('15__Redline  D20',  WIDE_RUNS)


	T('18__Reincarnate_in_A  S16',  GIMMICKS_VELOCITY)
	T('18__Reincarnate_in_A  S19',  SLOWDOWN)


	T('14__Reminiscence  S18',  TWISTS, STAMINA)
	T('14__Reminiscence  D20',  WIDE_RUNS, STAMINA)


	//T('14__Removable_Disk0  ',  )


	//T('14__Renai_Yuusha  ',  )


	T('16__Repentance  S19',  BRACKETS, ROLLING_BRACKETS)
	T('16__Repentance  D23',  ROLLING_BRACKETS)


	T('14__Requiem  S19',  TWISTS)
	T('14__Requiem  D23',  STAMINA, WIDE_RUNS)


	//T('15__Rhythm_Ta  ',  )


	//T('18__Rise_Up  ',  )


	T('16__Rising_Star  D19',  WIDE_RUNS, TWISTS_BACK)


	T('14__Robot_Battle  S14/S19',  TWISTS)
	T('14__Robot_Battle  D14',  STRETCH)
	T('14__Robot_Battle  D19',  DRILLS, BRACKETS)
	T('14__Robot_Battle  S22',  DRILLS)
	T('14__Robot_Battle  D24',  SLOWDOWN, DRILLS, WIDE_RUNS)


	//not on Phoenix: T('14__Rock_the_House  D18',  SLOWDOWN)
	T('14__Rock_the_House  D18',  DRILLS)
	T('14__Rock_the_House  D22',  DRILLS)


	T('14__Rock_the_House__SHORT  S15',  DRILLS)
	//not on Phoenix: T('14__Rock_the_House__SHORT  S15',  GIMMICKS_VELOCITY)
	T('14__Rock_the_House__SHORT  S18',  MEMORIZE, GIMMICKS_STOPS)


	T('05__Rolling_Christmas  S17',  EXOTIC_TURN_AROUND)
	T('05__Rolling_Christmas  S20',  TWISTS_SIDE, TWISTS_PLUS)
	T('05__Rolling_Christmas  D22',  TWISTS_BACK)


	//T('16__Rooftop  ',  )


	T('17__Rush_Hour  S16',  TWISTS)


	//T('17__Rush_More  ',  )


	T('15__Sarabande  S19',  TWISTS, TRIPLES, BRACKETS)
	T('15__Sarabande  D21',  TWISTS)
	T('15__Sarabande  D24',  TWISTS_BACK)


	//T('15__Sarabande__SHORT  ',  )


	T('14__Scorpion_King  D16',  TWISTS_BACK)
	T('14__Scorpion_King  S19',  TWISTS)
	T('14__Scorpion_King  D23',  BRACKETS_PLUS, ROLLING_BRACKETS)


	T('17__See  D20',  TWISTS_BACK)
	T('17__See  D23',  BRACKETS, STEP_HOLD, WIDE_RUNS, SLOWDOWN)


	//T('15__Seize_My_Day  ',  )


	T('14__Selfishness  D18',  WIDE_RUNS)
	//not on Phoenix: T('14__Selfishness  D20',  GIMMICKS, SLOWDOWN)
	T('14__Selfishness  D20',  TWISTS_HDB_QUAD)


	//T('14__Selfishness__SHORT  ',  )


	T('07__Set_Me_Up  D17',  TWISTS_BACK)


	//T('14__Setsuna_Trip  ',  )


	T('03__She_Likes_Pizza  D18',  WIDE_RUNS)
	T('03__She_Likes_Pizza  D24',  DRILLS)


	T('17__Showdown  S20',  BRACKETS)
	T('17__Showdown  D22',  BRACKETS_PLUS)


	T('15__Shub_Niggurath  D17',  TWISTS)
	T('15__Shub_Niggurath  D23',  TWISTS_BACK, GIMMICKS_STOPS)
	T('15__Shub_Niggurath  S24',  DRILLS)


	//T('15__Shub_Niggurath__SHORT  ',  )


	//T('15__Shub_Sothoth  ',  )


	//T('14__Silhouette_Effect  ',  )


	T('14__Silhouette_Effect__SHORT  D17',  DRILLS_PLUS)


	//T('15__Silver_Beat  ',  )


	T('17__Simon_Says_Eurodance  S20',  TWISTS_PLUS)
	T('17__Simon_Says_Eurodance  D22',  TWISTS, WIDE_RUNS, STAMINA)


	//T('16__Skeptic  ',  )


	T('18__Skybound  D20',  TWISTS_HDB, WIDE_RUNS)


	T('05__Slam  S18.Phoenix',  JUMPS)
	T('05__Slam  D22',  BRACKETS, WIDE_RUNS, JACKS, JUMPS)
	T('05__Slam  D24',  BRACKETS_PLUS)


	T('16__Slapstick_Parfait  D18',  EXOTIC_BLUE_YELLOW, TWISTS_BACK)
	T('16__Slapstick_Parfait  S19/D21',  TWISTS)
	T('16__Slapstick_Parfait  D21',  WIDE_RUNS)


	//not on Phoenix: T('11__Smells_Like_a_Chocolate  D18',  SLOWDOWN)


	T('14__Smile_Diary  S19',  TWISTS)


	//T('16__Snapping  ',  )


	//T('15__Sober  ',  )


	//T('17__Soldiers  ',  )


	T('17__Solfeggietto  S19/D20',  STAMINA)
	T('17__Solfeggietto  S21',  TWISTS, STAMINA, GIMMICKS_VELOCITY)
	T('17__Solfeggietto  S22',  TWISTS, STAMINA_PLUS)


	T('17__Solve_My_Hurt  D19',  WIDE_RUNS, STEP_HOLD)
	T('17__Solve_My_Hurt  S21/D23',  BRACKETS)


	T('04__Solitary  S17.Phoenix/S18',  TWISTS)
	//not on Phoenix:  T('04__Solitary  S17.Phoenix/S18',  GIMMICKS_STOPS)


	T('0E__Solitary_1_5  S16',  DRILLS, TWISTS)
	// not on Phoenix:  '0E__Solitary_1_5  S16'  GIMMICKS_VELOCITY 180 bpm at the end
	T('0E__Solitary_1_5  D18',  TWISTS)


	T('0B__Solitary_2  S18',  STAMINA, TWISTS)
	T('0B__Solitary_2  D20',  STAMINA, TWISTS, WIDE_RUNS)
	T('0B__Solitary_2  D21',  BRACKETS, ROLLING_BRACKETS, RUNS_AS_BRACKETS)


	//T('17__Solve_My_Hurt__SHORT  ',  )


	T('17__Sonic_Boom  S23',  BRACKETS)


	//T('14__Sora_no_Shirabe  ',  )


	T('10__Sorceress_Elise  D13',  WIDE_RUNS)
	T('10__Sorceress_Elise  S21',  DRILLS)
	T('10__Sorceress_Elise  D24',  DRILLS, ROLLING_BRACKETS, WIDE_RUNS)


	T('17__Spooky_Macaron  S14',  TWISTS)
	T('17__Spooky_Macaron  D25',  DRILLS)


	T('17__Spray  D19',  BRACKETS)


	T('17__Stager  S17/S19/D18/D20',  MEMORIZE, GIMMICKS_STOPS)


	T('12__Star_Command  D15',  TWISTS)


	T('16__Stardream  S21',  TWISTS)


	T('17__Stardream_Eurobeat_Remix  S19',  TWISTS)


	T('17__Stardream_Eurobeat_Remix__SHORT  S18/D20',  JUMPS)
	T('17__Stardream_Eurobeat_Remix__SHORT  D20',  STRETCH)


	//not on Phoenix:  T('14__Stardust_Overdrive  S18',  SLOWDOWN)
	T('14__Stardust_Overdrive  S18',  DRILLS, BRACKETS, TWISTS)
	//not on Phoenix:  T('14__Stardust_Overdrive  D19',  SLOWDOWN)
	T('14__Stardust_Overdrive  D23',  BRACKETS, SLOWDOWN)


	T('14__Stardust_Overdrive__SHORT  S16',  DRILLS, ROLLING_BRACKETS)


	//T('16__Starry_Night  ',  )


	//T('16__Starry_Night__FULL  ',  )


	T('15__Start_On_Red  S19',  TWISTS)


	T('15__Step  D20',  WIDE_RUNS)


	T('17__Storm  D19',  TWISTS)


	T('18__Storm_Chaser  D16',  TWISTS_HDB)
	T('18__Storm_Chaser  S18',  JACKS, TWISTS)


	T('07__Street_Show_Down  D19',  TWISTS, WIDE_RUNS)


	T('17__Sudden_Appearance_Image  S19/S21',  BRACKETS, TWISTS)
	T('17__Sudden_Appearance_Image  D21',  BRACKETS)
	T('17__Sudden_Appearance_Image  D23',  BRACKETS_PLUS)


	T('14__Sudden_Romance  S14',  TWISTS)
	T('14__Sudden_Romance  S19',  TWISTS, BRUTEFORCE, BRACKETS)
	T('14__Sudden_Romance  D19',  BRACKETS, DRILLS, WIDE_RUNS)


	//T('14__Sugar_Conspiracy_Theory  *',  BGA)
	T('14__Sugar_Conspiracy_Theory  S19',  TWISTS_SIDE)


	//T('14__Sugar_Free  ',  )


	//T('14__Sugar_Free__FULL  ',  )


	T('16__Sugar_Plum  S19',  TWISTS, JACKS)
	T('16__Sugar_Plum  D20',  JUMPS, JACKS, WIDE_RUNS)


	T('17__Super_Akuma_Emperor  S18',  JACKS)
	T('17__Super_Akuma_Emperor  D18',  WIDE_RUNS)


	T('15__Super_Capriccio  S16',  TWISTS_SIDE)
	T('15__Super_Capriccio  S19',  TWISTS)
	T('15__Super_Capriccio  D19',  TWISTS_HDB_QUAD)


	T('14__Super_Fantasy  S19',  TWISTS, STAMINA)
	T('14__Super_Fantasy  S20',  TWISTS_BACK, STAMINA, GIMMICKS_BLINKING)
	T('14__Super_Fantasy  D22',  TWISTS_BACK, WIDE_RUNS, STAMINA)


	//T('14__Super_Fantasy__SHORT  ',  )


	//T('18__Super_Haraguro_Pop  ',  )


	T('15__Super_Stylin  D21',  WIDE_RUNS, TWISTS)


	//T('14__Supermagic  ',  )


	T('17__Sweet_Wonderland  S20',  TWISTS, STAMINA)


	T('16__Switronic  S17',  TWISTS)
	T('16__Switronic  D18',  TWISTS_BACK, WIDE_RUNS)
	T('16__Switronic  D22',  GIMMICKS_BLINKING)


	T('16__Switronic__SHORT  S17/D17',  GIMMICKS_BLINKING)
	T('16__Switronic__SHORT  S17',  TWISTS)


	T('18__Sylaphz  D16',  WIDE_RUNS)


	//T('18__T_B_H  ',  )


	T('11__Take_Out  D13',  WIDE_RUNS)
	//not on Phoenix: T('11__Take_Out  D19',  SLOWDOWN)
	T('11__Take_Out  D19',  DRILLS)
	T('11__Take_Out  S20',  SLOWDOWN)
	T('11__Take_Out  D22/D23.Phoenix',  SLOWDOWN)


	T('16__Tales_of_Pumpnia  D18/S20/D21',  NAKAKA)


	T('16__Tantanmen  D20',  TWISTS)


	//T('17__Teddy_Bear  ',  )


	//T('17__Teddy_Bear__FULL  ',  )


	//T('16__Telling_Fortune_Flower  ',  )


	T('17__That_Kitty  S23/D24',  BRACKETS, DRILLS)


	T('17__The_Apocalypse  S20',  TWISTS, BRACKETS)


	//T('18__The_Deconstruction  ',  )


	T('11__The_Devil  S19/D20',  SLOWDOWN, GIMMICKS_VELOCITY)


	T('16__The_End_of_the_World  S20',  EXOTIC_CENTRALHOLD)


	T('15__The_Festival_of_Ghost2  D17',  TWISTS, GIMMICKS_VELOCITY)
	T('15__The_Festival_of_Ghost2  S18',  TWISTS)
	T('15__The_Festival_of_Ghost2  D20',  TWISTS_BACK, GIMMICKS_VELOCITY)


	T('18__The_Last_Rebellion  S16',  BRUTEFORCE)


	T('18__The_Last_Stand  S21',  BRACKETS)


	//T('16__The_Little_Prince  ',  )


	//T('0F__The_People_Didnt_Know  *',  BGA)
	T('0F__The_People_Didnt_Know  D17',  TWISTS_BACK)


	//T('15__The_Quick_Brown_Fox  S19',  HIGHBPM)


	T('16__The_Reverie  S19',  JACKS, TWISTS)
	T('16__The_Reverie  D22',  TWISTS)


	T('14__The_Revolution  S17/S19',  TWISTS)


	T('18__The_Stranger  S18',  TWISTS)
	T('18__The_Stranger  D19',  TWISTS)
	T('18__The_Stranger  S20',  BRACKETS)


	//T('17__This_game_does_not_exist  ',  )


	T('07__Till_the_End_of_Time  S17',  TWISTS_BACK, ROLLING_BRACKETS)


	//T('15__Time_Attack_Blue  ',  )


	//T('16__Time_for_the_Moon_Night  ',  )


	//T('16__Time_for_the_Moon_Night__FULL  ',  )


	//T('18__Time_Wanderer  ',  )


	T('16__Timing  S18',  TWISTS)
	//not on Phoenix: T('16__Timing  S18',  SLOWDOWN)
	T('16__Timing  D19',  WIDE_RUNS)


	T('0F__Toccata  D15',  WIDE_RUNS)
	T('0F__Toccata  S17',  TWISTS_BACK)
	T('0F__Toccata  D18',  TWISTS, WIDE_RUNS)


	T('17__Tomboy  S19',  BRACKETS, TWISTS)
	T('17__Tomboy  D20',  TWISTS_BACK)


	T('16__Transacaglia_in_G_minor  S19',  TWISTS)


	//T('18__Transmission  ',  )


	//T('14__Trashy_Innocence  ',  )


	T('0B__Tream_Vook_of_the_War  D17',  WIDE_RUNS, TWISTS_BACK)


	T('15__Travel_to_Future  S11',  TWISTS)
	T('15__Travel_to_Future  S19',  JACKS, TWISTS, FOOTSWITCHES)
	T('15__Travel_to_Future  D23',  JACKS)


	T('12__Tribe_Attacker  D17',  WIDE_RUNS_PLUS)


	T('17__Trickl4sh_220  S21',  BRACKETS)


	//T('15__Tritium  ',  )


	T('16__Tropicanic  S19/D21',  TWISTS)


	T('11__Trotpris__SHORT  D15',  STRETCH)


	T('03__Turkey_March  S17',  JACKS)
	T('03__Turkey_March  S19',  TWISTS)
	T('03__Turkey_March  D21',  WIDE_RUNS_PLUS, JUMPS)


	T('10__Turkey_March_Minimal_Tunes  S17',  TWISTS_SIDE, GIMMICKS_VELOCITY)
	T('10__Turkey_March_Minimal_Tunes  D18',  TWISTS_BACK)


	T('15__Twist_of_Fate  S19/D21',  MEMORIZE, SLOWDOWN_PLUS)


	T('17__Yo_Say_Fairy  S20',  FOOTSWITCHES, TWISTS)
	T('17__Yo_Say_Fairy  D22',  WIDE_RUNS)


	T('14__Yog_Sothoth__SHORT  S14',  TWISTS)  
	T('14__Yog_Sothoth__SHORT  D16',  TWISTS_BACK)  


	T('14__Yoropiku_Pikuyoro  S22',  DRILLS)


	T('10__U_Got_2_Know  S19',  TWISTS, STAMINA)
	T('10__U_Got_2_Know  S20',  TWISTS)


	T('13__U_Got_Me_Rocking  D17',  TWISTS_BACK)

	T('13__U_Got_Me_Rocking__SHORT  D17',  TWISTS, WIDE_RUNS)


	T('0D__Ugly_Dee  S17',  MEMORIZE)


	T('0F__Ugly_Duck_Toccata  S17',  TWISTS)


	T('17__Uh_Heung  S22',  EXOTIC_HANDS)


	//T('16__Ultimatum  ',  )


	//T('18__Ultra_Synergy_Matrix  ',  )


	T('18__Under_the_Christmas_Stars  S18',  TWISTS)
	T('18__Under_the_Christmas_Stars  D19',  TWISTS)


	T('17__Underworld  D25',  BRACKETS)


	T('17__Ultimate_Eyes  S14',  JACKS)


	//T('18__Unfelicitas  ',  )


	T('13__Unique  S16.XX',  JACKS)
	T('13__Unique  D18',  STRETCH)


	//T('14__Unlock  ',  )


	T('18__Until_Defined  D16',  WIDE_RUNS)
	T('18__Until_Defined  S21',  BRACKETS)


	T('18__Untitled  S21',  DRILLS)


	//T('15__Up_n_Down  ',  )


	//T('15__Up_n_Down__FULL  ',  )


	T('0F__Uprock  S17',  MEMORIZE)


	T('15__Up_n_Up  S17',  TWISTS)


	T('16__Uranium  S19',  TWISTS)
	T('16__Uranium  D24',  WIDE_RUNS, TWISTS)


	T('15__Utsushiyo_No_Kaze  S17',  JUMPS)
	T('15__Utsushiyo_No_Kaze  D20',  TWISTS_HDB_QUAD)


	T('15__V3  S14',  JACKS)
	//not on Phoenix:  T('15__V3  D21',  SLOWDOWN)
	T('15__V3  D21',  WIDE_RUNS)
	T('15__V3  D24',  TWISTS_BACK)


	T('10__Vacuum  S16',  JACKS)
	T('10__Vacuum  D17',  WIDE_RUNS, JACKS)
	T('10__Vacuum  S19',  DRILLS)


	//not on Phoenix:  T('16__Vanish  D13',  SLOWDOWN)
	T('16__Vanish  S20',  TWISTS, GIMMICKS_VANISH)
	// not on Phoenix:  '16__Vanish  S20' earthworm in the end
	T('16__Vanish  D24',  TWISTS, WIDE_RUNS)


	//T('17__Vanish_2_Roar_of_the_invisible_dragon  ',  )


	//T('17__Vector  ',  )


	//T('14__Venus  ',  )


	T('17__Versailles  S21',  TWISTS, STAMINA)
	T('17__Versailles  D23',  SLOWDOWN)


	//T('14__Very_Good  ',  )


	//T('16__Very_Nice  ',  )


	//T('16__Very_Nice__FULL  ',  )


	//T('14__video_out_c  ',  )


	T('14__Violet_Perfume  S17',  TWISTS)


	//T('15__Visual_Dream_II  ',  )


	T('17__Viyellas_Nightmare  S19',  DRILLS)


	T('07__Vook  D15',  TWISTS_BACK)
	T('07__Vook  D22',  WIDE_RUNS_PLUS)


	T('15__Vulcan  S22',  TWISTS_SIDE)


	T('12__VVV  D17/D19/S23',  SLOWDOWN, GIMMICKS_VELOCITY)
	T('12__VVV  S23',  TWISTS)


	T('15__Waltz_of_Doge  S14',  EXOTIC_TURN_AROUND)
	T('15__Waltz_of_Doge  S17',  TWISTS)
	T('15__Waltz_of_Doge  S19',  EXOTIC_CENTRALHOLD)


	//T('18__We_Love_Your_Step  ',  )


	T('16__Wedding_Crashers  D19',  WIDE_RUNS)
	T('16__Wedding_Crashers  S21',  TWISTS)


	T('16__Wedding_Crashers__SHORT  S18',  TWISTS)
	T('16__Wedding_Crashers__SHORT  D20',  TWISTS_BACK)


	//T('18__Whitemare  ',  )


	T('0D__Wi_Ex_Doc_Va  D17',  TWISTS_BACK)


	T('16__Wicked_Legend  D18',  WIDE_RUNS)
	T('16__Wicked_Legend  S20',  TWISTS, JACKS, GIMMICKS_STOPS)


	T('07__Will_o_the_Wisp  S19',  TWISTS_SIDE)
	T('07__Will_o_the_Wisp  D20/D21.Phoenix',  WIDE_RUNS)


	T('0C__Witch_Doctor  S19',  EXOTIC_TURN_AROUND, DRILLS)
	T('0C__Witch_Doctor  D19',  DRILLS)


	T('10__Witch_Doctor__SHORT  S14',  EXOTIC_TURN_AROUND)


	T('0D__Witch_Doctor_1  S17.Phoenix',  TWISTS)
	T('0D__Witch_Doctor_1  S18.Phoenix/D21.Phoenix',  TWISTS_BACK)
	T('0D__Witch_Doctor_1  D17',  TWISTS_HDB_QUAD)
	//not on Phoenix: T('0D__Witch_Doctor_1  S19',  GIMMICKS)
	T('0D__Witch_Doctor_1  S19',  TWISTS_BACK, BRUTEFORCE)
	T('0D__Witch_Doctor_1  D20',  WIDE_RUNS, TWISTS_BACK, BRACKETS)


	T('11__We_Got_2_Know  D18',  TWISTS_BACK)


	T('11__What_Happened  D20',  BRACKETS)
	T('11__What_Happened  D23',  BRACKETS_PLUS)


	T('17__Whisper  D18',  WIDE_RUNS)



	T('13__Windmill  D23',  TWISTS_BACK, ROLLING_BRACKETS)


	T('07__Winter  S20',  TWISTS, STAMINA)
	T('07__Winter  D21',  WIDE_RUNS)


	T('17__Wither_Garden  S20',  JACKS, TWISTS)


	T('11__X_Rave  S17',  ROLLING_BRACKETS)


	T('11__X_Rave__SHORT  D18',  ROLLING_BRACKETS)


	T('10__X_Tree  D16/D22',  WIDE_RUNS)


	T('0A__X_Treme  S18',  TWISTS)
	T('0A__X_Treme  D21',  WIDE_RUNS_PLUS)


	T('16__Xeroize  D18/D22',  WIDE_RUNS)
	T('16__Xeroize  S21/D22',  TWISTS_BACK)
	T('16__Xeroize  D22',  STRETCH, BRACKETS)


	//T('16__XX_Opening__SHORT  ',  )


	T('13__Yeo_Rae_A  S13',  SLOWDOWN);


	//T('14__Yog_Sothoth  ',  )


	T('14__You_again_my_love  S14',  TWISTS)
	T('14__You_again_my_love  D15',  WIDE_RUNS)


	T('16__You_and_I  S14',  TWISTS)
	T('16__You_and_I  S21',  BRACKETS)


	T('14__You_Got_Me_Crazy  S18',  TWISTS_BACK)
	T('14__You_Got_Me_Crazy  D18',  TWISTS_BACK)


	T('16__Your_Mind  S21',  JACKS)


	//T('15__Youre_the_Best  ',  )

	//T('0B__Deja_Vu  aNM',  MEMORIZE)



	//ApplyPhoenixTitles( tracklist )
	ApplyPhoenix2Titles( tracklist )


/*
	AddTagNote( "M-runs",
		[
			"Mr. Larpus  S-22",
			"Dignity  S-22",
		] )

	AddTagNote( "brackets",
		[
			"1950  D-21",
			"1950  D-25",
			"1950  S-25",
			"Achluoias  D-24",
			"Achluoias  S-24",
			"Avalanche  D-24",
			"Avalanche  S-22",
			"Bad &infin; End &infin; Night  D-23",
			"BanYa-P Guitar Remix  D-24",
			"BanYa-P Guitar Remix  S-22",
			"Beat the Ghost  S-18",
			"Chicken Wing  S-21",
			"Chicken Wing  S-22",
			"Chicken Wing  D-23",
			"Cleaner  D-26",
			"Cleaner  [SHORT]  D-20",
			"Crashday  D-26",
			"Creed -1st Desire-  D-23",
			"Creed -1st Desire-  S-21",
			"Dawn of the Apocalypse  S-21",
			"Dream to Nightmare  D-22",
			"Dream to Nightmare  D-24",
			"Dream to Nightmare  S-19",
			"Dream to Nightmare  S-22",
			"Elise  D-23",
			"Enhanced Reality  D-20",
			"Exceed 2 Opening  D-19",
			"Final Audition episode 1  D-23",
			"Hi-Bi  D-20",
			"Houkago Stride  D-21",
			"Hyacinth  D-19",
			"Hyacinth  D-23",
			"Hypnosis (SynthWulf Mix)  D-20",
			"Ignis Fatuus (DM Ashura Mix)  D-25",
			"Ignis Fatuus (DM Ashura Mix)  [SHORT]  D-21",
			"Just Hold On (To All Fighters)  D-25",
			"Leakage Voltage  D-20",
			"Leakage Voltage  D-22",
			"Lucid (PIU Edit)  D-23",
			"Mad5cience  S-20",
			"Mental Rider  D-23",
			"Meteorize  S-17",
			"Monkey Fingers 2  D-19",
			"Napalm  D-23",
			"Passacaglia  D-22",
			"Red Swan  D-20",
			"Red Swan  D-21",
			"Slam  S-18",
			"Stardust Overdrive  D-24",
			"Switchback  D-18",
			"The Revolution  D-22",
			//?"Turkey March  D-19",
			"Vacuum Cleaner  S-25",
			"Video Out C  S-22",
			"What Do You Really Want?  S-19",
			"What Happened  D-20",
			"What Happened  D-23",
			"Windmill  D-24",
			"Witch Doctor #1  D-19",
			"X-Rave  S-17",
			"Yog-Sothoth  D-25",
		] )

	/*
	*/
/*
	AddTagNote( "extreme-twists",
		[
			"Love is a Danger Zone 2  D-23",
			"Love is a Danger Zone (Cranky Mix)  S-19",
			"Love is a Danger Zone (Cranky Mix)  S-22",
		] );


	AddTagNote( "lol",
		[
			"VVV  D-16",
			"Destination  [SHORT]  D-18",
			"Final Audition  S-15",
			"Pumptris (8Bit ver.)  [SHORT]  D-22",
		])
*/

	ConvertAllTagsToInfo( tracklist );
}
