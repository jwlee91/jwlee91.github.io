const email="jeongwoo_lee@korea.ac.kr";
const articles=[
[2025,"태국 까우끌라이당 해산 이후 시위 빈도 감소 요인 분석: 정당 요인을 중심으로","아시아리뷰 15(2), 129–164","https://doi.org/10.24987/SNUACAR.2025.8.15.2.129"],
[2024,"태국 MZ세대의 SNS 활용, 경제 상황에 대한 비관이 정치적 관심에 미치는 영향","동아연구 43(2), 193–231","https://doi.org/10.33334/sieas.2024.43.2.193"],
[2023,"태국의 세대 정치: 세대의 차이와 유권자의 정치적 관심","동남아시아연구 33(4), 85–121","https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART003020329"],
[2022,"Electoral competition and government health expenditure in electoral autocracies: A pessimistic view","International Area Studies Review 25(3), 195–213","https://doi.org/10.1177/22338659221112997"],
[2019,"Education Level of Constituencies, Accountability, and Presidential Impeachment Voting in New Democracies: Evidence from the Philippine House of Representatives","The Southeast Asian Review 29(2), 193–227","https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002471340"],
[2018,"베트남과 필리핀의 대중국 전략 비교연구: 남중국해 해양 분쟁에 대한 대응을 중심으로","동남아시아연구 28(4), 31–76","https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002411143","전상현"],
[2017,"Puzzling Policy Shifts: Fickle Western Support of Democracy Promotion in Economically Salient Countries","Politikon: IAPSS Journal of Political Science 32, 42–59","https://politikon.iapss.org/index.php/politikon/article/view/59","Kirstie Lynn Dobbs"]
];
const books=[
["book.jpg","인터뷰로 만나는 태국 민주주의","산지니",2025,"저서|Author|ผู้เขียน","https://www.yes24.com/product/goods/167431653","Thai Democracy through Interviews|ประชาธิปไตยไทยผ่านบทสัมภาษณ์"],
["scam.jpg","스캠","산지니",2026,"번역|Translator|ผู้แปล","https://www.yes24.com/product/goods/193392788","Scam: Inside Southeast Asia’s Cybercrime Compounds|Scam: Inside Southeast Asia’s Cybercrime Compounds"],
["dialogue.png","한국-태국 민주주의 대화","민주화운동기념사업회",2025,"공동 편저|Co-editor|บรรณาธิการร่วม","https://searesearcher.org/Activities/?bmode=view&idx=169297043","Thailand-Korea Dialogues on Democratization|บทสนทนาไทย-เกาหลี: ว่าด้วยการสร้างสรรค์ประชาธิปไตย"]
];
const videos=[
["6ru03io6S6o","2026.12","TBS × H:AI • AI라운지 EP.30","태국의 스마트 권위주의와 감시|Smart authoritarianism and surveillance in Thailand|อำนาจนิยมอัจฉริยะและการสอดส่องในไทย"],
["YMB1ofB0FHo","2026.02","Asia Vision Forum","태국 MZ세대와 2019년 총선 이후의 정치적 균열|Thailand’s young voters and political divides since 2019|คนรุ่นใหม่ไทยกับรอยแยกทางการเมืองหลังการเลือกตั้งปี 2562"],
["_btasc2w9Kw","2025.12","채널산지니","태국 청년들에게 직접 들은 태국 정세|Thai politics in the words of young Thais|การเมืองไทยผ่านเสียงของคนหนุ่มสาวไทย"]
];
const topics=["비교정치|Comparative politics|การเมืองเปรียบเทียบ","권위주의와 민주화|Authoritarianism and democratization|อำนาจนิยมและการเปลี่ยนผ่านสู่ประชาธิปไตย","태국 정치|Thai politics|การเมืองไทย","세대 정치|Generational politics|การเมืองระหว่างรุ่น","시민사회와 사회운동|Civil society and social movements|ประชาสังคมและขบวนการทางสังคม","성소수자 정치|LGBTQ+ politics|การเมืองของผู้มีความหลากหลายทางเพศ"];
const education=[
["2027.02","고려대학교 정치외교학과 정치학 박사, 비교정치 전공 (학위수여 예정)|Ph.D. in Political Science, Comparative Politics, Korea University (expected February 2027)|ปริญญาเอก สาขารัฐศาสตร์ การเมืองเปรียบเทียบ มหาวิทยาลัยโคเรีย (คาดว่าจะได้รับปริญญาในเดือนกุมภาพันธ์ 2027)","태국 Z세대와 세대 갈등 정치","주형민"],
["2020.08","고려대학교 정치학 석사, 비교정치 전공|M.A. in Political Science, Comparative Politics, Korea University|ปริญญาโท สาขารัฐศาสตร์ การเมืองเปรียบเทียบ มหาวิทยาลัยโคเรีย","권위주의 국가의 선거 제도와 보건 지출","신재혁"],
["2017.02","강원대학교 정치외교학과 학사|B.A. in Political Science and Diplomacy, Kangwon National University|ปริญญาตรี สาขารัฐศาสตร์และการทูต มหาวิทยาลัยแห่งชาติคังวอน"]
];
const jobs=[
["2026–","동남아시아 지역연구자 네트워크 reSEArcher 대표|Representative, reSEArcher, a network of Southeast Asia scholars|ผู้แทนเครือข่ายนักวิจัยเอเชียตะวันออกเฉียงใต้ reSEArcher"],
["2022–","고려대학교 아세아문제연구원 손기영 교수 연구팀 보조연구원|Research Assistant, Prof. Key-young Son’s team, Asiatic Research Institute, Korea University|ผู้ช่วยวิจัย ทีมวิจัยของศาสตราจารย์ซน กียอง สถาบันวิจัยเอเชียศึกษา มหาวิทยาลัยโคเรีย"],
["2024.09–12","태국 쭐라롱껀대학교 정치학부 방문연구원|Visiting Researcher, Faculty of Political Science, Chulalongkorn University, Thailand|นักวิจัยอาคันตุกะ คณะรัฐศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย ประเทศไทย"],
["2021","국제개발협력학회 연구원|Researcher, Korea Association of International Development and Cooperation|นักวิจัย สมาคมความร่วมมือเพื่อการพัฒนาระหว่างประเทศแห่งเกาหลี"],
["2021","경기도 평택시청 일자리창출과 인턴|Intern, Job Creation Division, Pyeongtaek City Hall|นักศึกษาฝึกงาน ฝ่ายส่งเสริมการจ้างงาน เทศบาลเมืองพยองแท็ก"],
["2017–2019","고려대학교 아세아문제연구소 보조연구원|Research Assistant, Asiatic Research Institute, Korea University|ผู้ช่วยวิจัย สถาบันวิจัยเอเชียศึกษา มหาวิทยาลัยโคเรีย"]
];
const grants=[
["2026.09–2027.02","성소수자 정치지형 연구조사|Mapping the political landscape of LGBTQ+ communities|การสำรวจภูมิทัศน์ทางการเมืองของกลุ่มผู้มีความหลากหลายทางเพศ","한국게이인권운동단체 친구사이, RUN/OUT 프로젝트 책임연구원|Principal Investigator, RUN/OUT Project, Chingusai|หัวหน้าโครงการวิจัย RUN/OUT ของ Chingusai"],
["2024–2025","선거 권위주의 국가의 세대 정치: 태국의 사례|Generational Politics in Electoral Authoritarian Regimes: The Case of Thailand|การเมืองระหว่างรุ่นในระบอบอำนาจนิยมที่มีการเลือกตั้ง กรณีศึกษาประเทศไทย","한국연구재단 인문사회학술연구교수(B유형)|National Research Foundation of Korea, Humanities and Social Sciences Research Professor Program (Type B)|มูลนิธิวิจัยแห่งชาติเกาหลี โครงการศาสตราจารย์วิจัยด้านมนุษยศาสตร์และสังคมศาสตร์ (ประเภท B)"]
];
const service=[
["2025","민주화운동기념사업회 KDF Global Forum 자문위원|Advisor, KDF Global Forum, Korea Democracy Foundation|ที่ปรึกษา KDF Global Forum มูลนิธิประชาธิปไตยเกาหลี"],
["2025","5·18기념재단 광주청년민주포럼 기획위원장|Planning Committee Chair, Gwangju Youth Democracy Forum, May 18 Memorial Foundation|ประธานคณะกรรมการวางแผน เวทีประชาธิปไตยเยาวชนกวางจู มูลนิธิรำลึก 18 พฤษภาคม"],
["2023","5·18기념재단 광주인권상 1차 심사위원|First-round juror, Gwangju Prize for Human Rights, May 18 Memorial Foundation|กรรมการคัดเลือกรอบแรก รางวัลสิทธิมนุษยชนกวางจู มูลนิธิรำลึก 18 พฤษภาคม"],
["2022, 2019","고려대학교 일반대학원 총학생회장|President, Graduate Student Council, Korea University (two terms)|ประธานสภานักศึกษาระดับบัณฑิตศึกษา มหาวิทยาลัยโคเรีย สองวาระ"]
];
const awards=[["2023","한국동남아학회 연례학술회의 대학원생 우수논문상|Outstanding Graduate Student Paper Award, Korean Association of Southeast Asian Studies Annual Conference|รางวัลบทความดีเด่นระดับบัณฑิตศึกษา การประชุมประจำปีสมาคมเอเชียตะวันออกเฉียงใต้ศึกษาแห่งเกาหลี"]];
