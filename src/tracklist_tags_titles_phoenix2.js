"use strict";


import { AddTagNote } from './tracklist_notes.js'


export function ApplyPhoenix2Titles( tracklist )
{
	const PHOENIX2_TITLE = "#phoenix2.title"


	AddTagNote( tracklist, `Max Combo of 888 to get ${PHOENIX2_TITLE} 'DOGE MAJOR STOCKHOLDER'`, '15__Waltz_of_Doge  D20.Phoenix2' )
	AddTagNote( tracklist, `Perfect 927 / Great 1 / Miss 2 / Max Combo 747 to get ${PHOENIX2_TITLE} 'B.P.M FOLLOWER'`, '05__Beethoven_Virus  D18.Phoenix2' )
	AddTagNote( tracklist, `SSS+ to get ${PHOENIX2_TITLE} 'PUMP IS A SENSE'`, '07__Love_is_a_Danger_Zone  D21.Phoenix2' )
	AddTagNote( tracklist, `SSS+ to get ${PHOENIX2_TITLE} 'NO SKILLS NO PUMP'`, '0C__Moonlight  D22.Phoenix2' )
	AddTagNote( tracklist, `Score of 180,000 or less to get ${PHOENIX2_TITLE} 'HUMAN METRONOME'`, '13__Yeo_Rae_A  S1.Phoenix2' )
	AddTagNote( tracklist, `Score of 444,444 or less to get ${PHOENIX2_TITLE} 'PERFECT BREAKER'`, '15__Gargoyle__FULL  S21.Phoenix2' )
	AddTagNote( tracklist, `Clear with 160 or more misses to get ${PHOENIX2_TITLE} 'GOD OF CONTROL'`, '15__Gargoyle__FULL  S21.Phoenix2' )
	AddTagNote( tracklist, `Clear with AV999 to get ${PHOENIX2_TITLE} 'GRAND DADDY'`, '17__Big_Daddy  S21.Phoenix2' )


	function PHOENIX2_BOSS_TITLE( bossDetails, chart )
	{
		AddTagNote( tracklist, `ROUGH GAME or more to get ${PHOENIX2_TITLE}.bossbreaker of ${bossDetails} Boss breaker`, chart + ".Phoenix2" )
	}

	function PHOENIX2_BOSS_TITLE_S_D( bossDetails, singleChart, doubleChart )
	{
		PHOENIX2_BOSS_TITLE( `${bossDetails} Single`, singleChart )
		PHOENIX2_BOSS_TITLE( `${bossDetails} Double`, doubleChart )
	}

	PHOENIX2_BOSS_TITLE( '[The 1st]', '01__Another_Truth  S6'  )
	PHOENIX2_BOSS_TITLE( '[The 2nd]', '02__Extravaganza  S11' )
	PHOENIX2_BOSS_TITLE( '[The O.B.G]', '03__Turkey_March  S12' )
	PHOENIX2_BOSS_TITLE( '[The O.B.G SE]', '04__Mr_Larpus  S15' )
	PHOENIX2_BOSS_TITLE( '[Perfect Collection]', '05__Slam  S18' )
	PHOENIX2_BOSS_TITLE( '[EXTRA]', '09__Can_Can  D18' )
	PHOENIX2_BOSS_TITLE( '[THE REBIRTH]', '07__Love_is_a_Danger_Zone  S17' )
	PHOENIX2_BOSS_TITLE( '[THE PREX3]', '08__Bee  S17' )

	PHOENIX2_BOSS_TITLE_S_D( '[EXCEED]', '0A__Dignity  S21',
	                                     '0A__Dignity  D25' )

	PHOENIX2_BOSS_TITLE_S_D( '[EXCEED2]', '0B__Canon_D  S20',
	                                      '0B__Canon_D  D23' )

	PHOENIX2_BOSS_TITLE_S_D( '[ZERO]', '0C__Love_is_a_Danger_Zone_2  S22',
	                                   '0C__Love_is_a_Danger_Zone_2  D24' )

	PHOENIX2_BOSS_TITLE_S_D( '[NX]', '0D__Bemera  S24',
	                                 '0D__Bemera  D26' )

	PHOENIX2_BOSS_TITLE_S_D( '[NX2]', '0E__BanYa_P_Guitar_Remix  S23',
	                                  '0E__BanYa_P_Guitar_Remix  D25' )

	PHOENIX2_BOSS_TITLE_S_D( '[NXA]', '0F__Final_Audition_ep_2_X  S24',
	                                  '0F__Final_Audition_ep_2_X  D24' )

	PHOENIX2_BOSS_TITLE_S_D( '[FIESTA]', '10__Vacuum  S23',
	                                     '10__Vacuum  D25' )

	PHOENIX2_BOSS_TITLE_S_D( '[FIESTA EX]', '11__Vacuum_Cleaner  S25',
	                                        '11__Vacuum_Cleaner  D26' )

	PHOENIX2_BOSS_TITLE_S_D( '[FIESTA2]', '13__Ignis_Fatuus  S22',
	                                      '13__Ignis_Fatuus  D25' )

	PHOENIX2_BOSS_TITLE_S_D( '[PRIME]', '14__Paradoxx  S26',
	                                    '14__Paradoxx  D28' )

	PHOENIX2_BOSS_TITLE_S_D( '[PRIME2]', '15__Shub_Sothoth  S25',
	                                     '15__Shub_Sothoth  D27' )

	PHOENIX2_BOSS_TITLE_S_D( '[XX]', '16__Errorcode_0  S25',
	                                 '16__1949  D28' )

	PHOENIX2_BOSS_TITLE_S_D( '[PHOENIX]', '17__1948  S26',
	                                      '17__1948  D??(29)' )


	function PHOENIX2_SKILL_TITLE( skillType, charts )
	{
		for( const [index, chart] of charts.entries() )
			AddTagNote( tracklist, `SSS to get ${PHOENIX2_TITLE}.${skillType} [${index+1}]`, chart + ".Phoenix2" )
	}


	PHOENIX2_SKILL_TITLE( 'twist_s', [
		'14__Scorpion_King  S15',
		'07__Street_Show_Down  S16',
		'13__U_Got_Me_Rocking  S17',
		'0B__Solitary_2  S18',
		'10__U_Got_2_Know  S19',
		'0B__Canon_D  S20',
		'13__Love_is_a_Danger_Zone_Cranky_Mix  S21',
		'17__Duel  S21',
		'0C__Love_is_a_Danger_Zone_2  S22',
		'16__Uranium  S22'
	] )


	PHOENIX2_SKILL_TITLE( 'twist_d', [
		'15__Redline  D16',
		'04__Mr_Larpus  D17',
		'0A__Dignity  D17',
		'03__Final_Audition_2  D18',
		'02__Final_Audition  D19',
		'0D__Witch_Doctor_1  D20',
		'07__Love_is_a_Danger_Zone  D21',
		'14__Super_Fantasy  D22',
		'13__Love_is_a_Danger_Zone_Cranky_Mix  D23',
		'0C__Love_is_a_Danger_Zone_2  D24'
	] )


	PHOENIX2_SKILL_TITLE( 'run_s', [
		'16__Switronic  S15',
		'14__Super_Fantasy  S16',
		'11__Pavane  S17',
		'15__Gothique_Resonance  S18',
		'08__Bee  S19',
		'17__Jupin__SHORT  S20',
		'17__Horang_Pungryuga  S21',
		'16__Conflict  S22',
		'15__Gargoyle__FULL  S23',
		'0F__Final_Audition_ep_2_X  S24'
	] )


	PHOENIX2_SKILL_TITLE( 'run_d', [
		'02__Final_Audition  D17',
		'14__Yog_Sothoth  D18',
		'15__HTTP  D20',
		'08__Bee  D20',
		'16__Conflict  D21',
		'15__Sarabande  D21',
		'10__Destination__SHORT  D22',
		'15__Gargoyle__FULL  D22',
		'16__Baroque_Virus__FULL  D23',
		'0B__Canon_D__FULL  D24'
	] )


	PHOENIX2_SKILL_TITLE( 'drill', [
		'15__Hellfire  S15',
		'07__Vook  S16',
		'0D__Gun_Rock  S17',
		'0C__Moonlight  S18',
		'10__Vacuum  S19',
		'0E__Guitar_Man  S20',
		'0D__Wi_Ex_Doc_Va  S21',
		'11__Overblow  S21',
		'10__Sorceress_Elise  S22',
		'15__Death_Moon__SHORT  S23'
	] )


	PHOENIX2_SKILL_TITLE( 'gimmick', [
		'17__Stager  S17',
		'0D__Ugly_Dee  S17',
		'14__Rock_the_House__SHORT  S18',
		'08__Come_to_Me  S18',
		'07__Miss_s_Story  S19',
		'15__Nakakapagpabagabag  S19',
		'16__8_6  S20',
		'16__Tales_of_Pumpnia  S20',
		'17__Chaos_Again  S21',
		'11__Everybody_Got_2_Know  S21'
	] )


	PHOENIX2_SKILL_TITLE( 'slow', [
		'13__Yeo_Rae_A  S13',
		'15__Twist_of_Fate  S19',
		'0C__Moonlight  S20',
		'11__Night_Duty  S20',
		'14__Karyawisata  S21',
		'11__Take_Out  S21',
		'15__Twist_of_Fate  D21',
		'0C__Moonlight  D22',
		'11__Take_Out  D23',
		'0E__BanYa_P_Guitar_Remix  S23'
	] )


	PHOENIX2_SKILL_TITLE( 'half', [
		'16__Mopemope  D17',
		'11__Butterfly  D17',
		'15__Shub_Niggurath  D18',
		'14__Super_Fantasy  D19',
		'10__Phantom_Intermezzo  D20',
		'0C__Phantom  D20',
		'15__Utsushiyo_No_Kaze  D21',
		'15__Redline  D22',
		'0C__Love_is_a_Danger_Zone_try_to_B_P_M  D23',
		'14__Imprinting  D24'
	] )


	PHOENIX2_SKILL_TITLE( 'bracket', [
		'15__Allegro_Furioso  D20',
		'14__Mad5cience  S20',
		'16__Pop_Sequence  S21',
		'16__Meteo5cience  S21',
		'16__Phalanx_RS2018  S22',
		'16__Meteo5cience  D22',
		'11__What_Happened  D23',
		'14__Scorpion_King  D23',
		'16__Phalanx_RS2018  D24',
		'17__Hymn_of_Golden_Glory__SHORT  D24'
	] )
}
