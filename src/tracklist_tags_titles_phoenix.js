"use strict";


import { AddTagNote } from './tracklist_notes.js'


export function ApplyPhoenixTitles( tracklist )
{
	const PHOENIX_TITLE = "#phoenix.title"


	//AddTagNote( tracklist, '13__Yeo_Rae_A  S1', "Pass with score <= 180,000 to get " + PHOENIX_TITLE + " 'Human metronome'" );
	//AddTagNote( tracklist, '15__Gargoyle__FULL  S21', "Pass with score <= 444,444 to get " + PHOENIX_TITLE + " 'Perfect breaker'" );

	AddTagNote( tracklist, `SSS+ to get ${PHOENIX_TITLE} 'No skills no pump'`, '0C__Moonlight  D21' )
	AddTagNote( tracklist, `SSS+ to get ${PHOENIX_TITLE} 'PUMP IS A SENSE'`, '07__Love_is_a_Danger_Zone  D21' )

	// B.P.M FOLLOWER
	// [Beethoven Virus D18] Perfect 927 / Great 1 / Miss 2 / Max Combo 747

	// [Waltz of Doge D20] Max Combo of 888
	// DOGE MAJOR STOCKHOLDER

	function PHOENIX_BOSS_TITLE( bossDetails, chart )
	{
		AddTagNote( tracklist, `Pass to get ${PHOENIX_TITLE}.bossbreaker of ${bossDetails} Boss breaker`, chart + ".Phoenix" )
	}

	function PHOENIX_BOSS_TITLE_S_D( bossDetails, singleChart, doubleChart )
	{
		PHOENIX_BOSS_TITLE( `${bossDetails} Single`, singleChart )
		PHOENIX_BOSS_TITLE( `${bossDetails} Double`, doubleChart )
	}

	PHOENIX_BOSS_TITLE( '[The 1st]', '01__Another_Truth  S6'  )
	PHOENIX_BOSS_TITLE( '[The 2nd]', '02__Extravaganza  S11' )
	PHOENIX_BOSS_TITLE( '[The O.B.G]', '03__Turkey_March  S12' )
	PHOENIX_BOSS_TITLE( '[The O.B.G SE]', '04__Mr_Larpus  S15' )
	PHOENIX_BOSS_TITLE( '[Perfect Collection]', '05__Slam  S18' )
	PHOENIX_BOSS_TITLE( '[EXTRA]', '09__Can_Can  D18' )
	PHOENIX_BOSS_TITLE( '[THE REBIRTH]', '07__Love_is_a_Danger_Zone  S17' )
	PHOENIX_BOSS_TITLE( '[THE PREX3]', '08__Bee  S17' )

	PHOENIX_BOSS_TITLE_S_D( '[EXCEED]', '0A__Dignity  S21',
	                                    '0A__Dignity  D24' )

	PHOENIX_BOSS_TITLE_S_D( '[EXCEED2]', '0B__Canon_D  S20',
	                                     '0B__Canon_D  D23' )

	PHOENIX_BOSS_TITLE_S_D( '[ZERO]', '0C__Love_is_a_Danger_Zone_2  S22',
	                                  '0C__Love_is_a_Danger_Zone_2  D24' )

	PHOENIX_BOSS_TITLE_S_D( '[NX]', '0D__Bemera  S24',
	                                '0D__Bemera  D26' )

	PHOENIX_BOSS_TITLE_S_D( '[NX2]', '0E__BanYa_P_Guitar_Remix  S22',
	                                 '0E__BanYa_P_Guitar_Remix  D24' )

	PHOENIX_BOSS_TITLE_S_D( '[NXA]', '0F__Final_Audition_ep_2_X  S23',
	                                 '0F__Final_Audition_ep_2_X  D24' )

	PHOENIX_BOSS_TITLE_S_D( '[FIESTA]', '10__Vacuum  S23',
	                                    '10__Vacuum  D25' )

	PHOENIX_BOSS_TITLE_S_D( '[FIESTA EX]', '11__Vacuum_Cleaner  S25',
	                                       '11__Vacuum_Cleaner  D26' )

	PHOENIX_BOSS_TITLE_S_D( '[FIESTA2]', '13__Ignis_Fatuus  S22',
	                                     '13__Ignis_Fatuus  D25' )

	PHOENIX_BOSS_TITLE_S_D( '[PRIME]', '14__Paradoxx  S26',
	                                   '14__Paradoxx  D28' )

	PHOENIX_BOSS_TITLE_S_D( '[PRIME2]', '15__Shub_Sothoth  S25',
	                                    '15__Shub_Sothoth  D27' )

	PHOENIX_BOSS_TITLE_S_D( '[XX]', '16__Errorcode_0  S25',
	                                '16__1949  D28' )


	function PHOENIX_SKILL_TITLE( skillType, charts )
	{
		for( const [index, chart] of charts.entries() )
			AddTagNote( tracklist, `SSS to get ${PHOENIX_TITLE}.${skillType} [${index+1}]`, chart + ".Phoenix" )
	}


	PHOENIX_SKILL_TITLE( 'bracket', [
		'15__Allegro_Furioso  D20',
		'14__Mad5cience  S20',
		'16__Meteo5cience  S21',
		'11__What_Happened  S21',
		'16__Phalanx_RS2018  S22',
		'16__Meteo5cience  D22',
		'11__What_Happened  D23',
		'16__Pop_Sequence  D23',
		'14__Scorpion_King  D23',
		'16__Phalanx_RS2018  D24'
	] )


	PHOENIX_SKILL_TITLE( 'half', [
		'16__Mopemope  D17',
		'11__Butterfly  D17',
		'15__Shub_Niggurath  D18',
		'14__Super_Fantasy  D18',
		'0C__Phantom  D19',
		'15__Utsushiyo_No_Kaze  D20',
		'0D__Witch_Doctor_1  D21',
		'15__Redline  D22',
		'0C__Love_is_a_Danger_Zone_try_to_B_P_M  D23',
		'14__Imprinting D24'
	] )


	PHOENIX_SKILL_TITLE( 'gimmick', [
		'13__Yeo_Rae_A  S13',
		'16__8_6  S16',
		'0D__Ugly_Dee  S17',
		'08__Come_to_Me  S17',
		'14__Rock_the_House__SHORT  S18',
		'07__Miss_s_Story  S19',
		'15__Nakakapagpabagabag  S19',
		'15__Twist_of_Fate  S19',
		'16__8_6  S20',
		'11__Everybody_Got_2_Know  S21'
	] )


	PHOENIX_SKILL_TITLE( 'drill', [
		'15__Hellfire  S15',
		'07__Vook  S16',
		'0D__Gun_Rock  S17',
		'0C__Moonlight  S18',
		'10__Vacuum  S19',
		'11__Overblow  S20',
		'10__Sorceress_Elise  S21',
		'14__Rock_the_House  D22',
		'0C__Witch_Doctor  D23',
		'0D__Wi_Ex_Doc_Va  D24'
	] )


	PHOENIX_SKILL_TITLE( 'run', [
		'16__Switronic  S15',
		'14__Super_Fantasy  S16',
		'11__Pavane  S17',
		'15__Gothique_Resonance  S18',
		'10__Napalm  S19',
		'08__Bee  D20',
		'15__Sarabande  D21',
		'15__Gargoyle__FULL  D22',
		'16__Baroque_Virus__FULL  D23',
		'14__Yog_Sothoth  D24'
	] )


	PHOENIX_SKILL_TITLE( 'twist', [
		'14__Scorpion_King  S15',
		'07__Street_Show_Down  S16',
		'13__U_Got_Me_Rocking  S17',
		'0B__Solitary_2  S18',
		'10__U_Got_2_Know  S19',
		'0D__Witch_Doctor_1  D20',
		'07__Love_is_a_Danger_Zone  D21',
		'14__Super_Fantasy  D22',
		'13__Love_is_a_Danger_Zone_Cranky_Mix  D23',
		'08__Bee D24'
	] )
}
