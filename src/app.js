'use strict';
function eventSite(data, assets, locale = 'en') {
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const copy = {
  "en": {
    "页面语言": "Language",
    "游戏如何帮助学习？<br><em>How can games help us learn?</em>": "How can games help us learn?",
    "把卡带拖到游戏机上，看看每位演讲者会讲什么；也可以先点卡带，再点卡槽。": "Drag a cartridge onto the console to see what each speaker will cover. Or click a cartridge, then click the slot.",
    "嘉宾介绍<br><em>Speakers</em>": "<em>Speakers</em>",
    "三位任职于芬兰、瑞典和中国高校的研究者，以及两位乌普萨拉大学的学生演讲者，分享游戏与教育的不同路径。": "Three researchers based at universities in Finland, Sweden and China, joined by two student speakers from Uppsala University, share different approaches to games in education.",
    "活动日程<br><em>Programme</em>": "<em>Programme</em>",
    "12 月 11 日。可切换斯德哥尔摩时间、北京时间或 UTC。": "11 December. View times in Stockholm time, Beijing time or UTC.",
    "观看须知<br><em>Event details</em>": "<em>Event details</em>",
    "了解本次直播的时间、语言和观看方式。": "Find the livestream details, event times and languages.",
    "线上直播<br><em>Watch online</em>": "<em>Watch online</em>",
    "12 月 11 日可通过腾讯会议或 Zoom 观看。腾讯会议号 835-761-847，点击下方按钮即可入会；通过 Eventbrite 报名可获取 Zoom 链接。": "Register on Eventbrite to receive the Zoom link for 11 December.",
    "Games in Education": "Games in Education",
    "Games in<br><em>Education</em>": "Games in<br><em>Education</em>",
    "游戏能不能真正帮助学习？又该怎样帮助学习？": "Can games really help us learn? If so, how?",
    "12 月 11 日 · 斯德哥尔摩 09:00–12:00 / 北京 16:00–19:00": "11 December · 09:00–12:00 Stockholm / 16:00–19:00 Beijing",
    "腾讯会议和 Zoom 线上直播 · 英文演讲，中文字幕": "Online via Zoom · In English, with Chinese subtitles",
    "商业游戏进课堂 / Games in Class": "Games in Class",
    "刘梦霏 · 课游（Class-i-Game）与游戏素养": "Liu Mengfei · Class-i-Game and game literacy",
    "游戏素养只属于青少年玩家吗？刘梦霏主张让教师、家长等“非玩家”也理解游戏，让商业游戏走进日常课堂，推动社会从“防沉迷”走向“游戏育人”。": "Is game literacy only for young players? Liu Mengfei argues that teachers and parents should understand games too, so that commercial games can enter everyday classrooms and the conversation can move from restriction to constructive, game-based education.",
    "游戏化教育 / Gamification": "Gamification",
    "Daniel Cermak-Sassenrath · 教育游戏化及其挑战": "Daniel Cermak-Sassenrath · Educational gamification and its challenges",
    "教育游戏化能为学习带来什么？放进真实的教学场景，它又会遇到哪些挑战？": "What can gamification bring to learning, and what challenges come with it in real teaching?",
    "游戏设计与学习 / Game Design": "Game Design and Learning",
    "Antti Koskinen · 学习游戏的设计与学习体验": "Antti Koskinen · Learning game design and learner experience",
    "学习游戏及其设计，如何影响学习者的动机、情感体验和个体学习过程？Antti 从游戏式学习的实验研究出发展开讨论。": "How do learning games and their design shape learners’ motivation, emotional experiences and individual learning processes? Antti draws on experimental research on game-based learning.",
    "学生研究 / Student Research": "Student Research",
    "Mette Christiansen · Polina Smirnova · 儿童的分享行为": "Mette Christiansen · Polina Smirnova · Children’s sharing",
    "孩子在游戏里的分享，和现实生活中的分享有关系吗？两位学生演讲者结合游戏内的分享提示和独裁者博弈实验，研究 8 至 10 岁儿童在游戏内外分享行为之间的关联。": "Is how children share in a game related to how they share in real life? Two student speakers study children aged 8–10, using an in-game sharing prompt and a dictator task.",
    "刘梦霏 Liu Mengfei": "Liu Mengfei",
    "北京师范大学艺术与传媒学院 · 游戏的人档案馆馆长\nSchool of Arts and Communication, Beijing Normal University · Curator, 游戏的人档案馆 Homo Ludens Archive": "School of Arts and Communication, Beijing Normal University · Curator, 游戏的人档案馆 Homo Ludens Archive",
    "北京师范大学艺术与传媒学院数字媒体系讲师、硕士生导师，游戏研究学者，兼任“游戏的人档案馆”馆长\n\n研究聚焦于游戏史、游戏文化、游戏素养教育及游戏化学习设计。针对数字时代教育面临的挑战，她提出游戏素养不仅关乎青少年玩家，更应覆盖教师、家长等“非玩家”群体，推动社会从“单向防沉迷与限制”转向“建设性的游戏育人”。在实践层面，她发起了“游戏育人工作坊”，与高校学生及一线教师共同探索商业游戏在日常课堂中的教育应用与教案开发。\n\nLecturer and Master’s Supervisor, Department of Digital Media, School of Arts and Communication, Beijing Normal University; Game Studies Scholar; Curator, 游戏的人档案馆 Homo Ludens Archive\n\nHer research focuses on game history, game culture, game literacy, and game-based learning design. Addressing the challenges of education in the digital age, she advocates expanding game literacy beyond young players to include \"non-players\" such as teachers and parents—shifting public discourse from one-way restriction toward constructive educational engagement. In practice, she initiated the Games in Education Workshop, working alongside university students and practicing teachers to explore the classroom integration of commercial games and co-develop lesson plans.": "Lecturer and Master’s Supervisor, Department of Digital Media, School of Arts and Communication, Beijing Normal University; Game Studies Scholar; Curator, 游戏的人档案馆 Homo Ludens Archive\n\nHer research focuses on game history, game culture, game literacy, and game-based learning design. Addressing the challenges of education in the digital age, she advocates expanding game literacy beyond young players to include \"non-players\" such as teachers and parents—shifting public discourse from one-way restriction toward constructive educational engagement. In practice, she initiated the Games in Education Workshop, working alongside university students and practicing teachers to explore the classroom integration of commercial games and co-develop lesson plans.",
    "报告题目待定 / To be announced": "Talk title to be announced",
    "09:05–09:35 CET / 16:05–16:35 北京": "09:05–09:35 CET / 16:05–16:35 Beijing",
    "教师、硕士生导师 / Lecturer and master’s supervisor": "Lecturer and master’s supervisor",
    "Daniel Cermak-Sassenrath": "Daniel Cermak-Sassenrath",
    "Uppsala University, Department of Game Design（乌普萨拉大学游戏设计系）": "Uppsala University, Department of Game Design",
    "研究游戏设计与教育游戏，曾参与欧盟 H2020 CHARMING 项目，和化工教育学者合作开发教育游戏，并探索让学生自己设计游戏的教学方式。\n\nResearches game design and educational games. He took part in the EU H2020 project CHARMING, developing educational games with chemical engineering educators, and explores teaching approaches in which students design their own games.": "Researches game design and educational games. He took part in the EU H2020 project CHARMING, developing educational games with chemical engineering educators, and explores teaching approaches in which students design their own games.",
    "Educational gamification and challenges connected to it": "Educational gamification and challenges connected to it",
    "09:40–10:10 CET / 16:40–17:10 北京": "09:40–10:10 CET / 16:40–17:10 Beijing",
    "研究者 / Researcher": "Researcher",
    "Antti Koskinen": "Antti Koskinen",
    "Tampere University（芬兰坦佩雷大学）": "Tampere University",
    "研究游戏式学习（game-based learning）的设计，用实验检验具体的游戏设计怎样影响学生的学习和动机，涉及情感化设计、难度自适应以及用游戏帮助中学生理解 AI 伦理等课题。\n\nResearches the design of game-based learning, using experiments to test how specific game design choices affect students' learning and motivation. Topics include emotional design, difficulty adaptation, and a game that helps secondary-school students understand AI ethics.": "Researches the design of game-based learning, using experiments to test how specific game design choices affect students' learning and motivation. Topics include emotional design, difficulty adaptation, and a game that helps secondary-school students understand AI ethics.",
    "11:30–12:00 CET / 18:30–19:00 北京": "11:30–12:00 CET / 18:30–19:00 Beijing",
    "刘梦霏报告 / Liu Mengfei Talk": "Liu Mengfei Talk",
    "报告 / Talk": "Talk",
    "报告题目待定。报告后预留 5 分钟机动时间。": "Talk title to be announced. A five-minute buffer follows the talk.",
    "腾讯会议 / Zoom 线上直播": "Online via Zoom",
    "Daniel 报告 / Daniel’s Talk": "Daniel’s Talk",
    "Educational gamification and challenges connected to it。报告后预留 5 分钟机动时间。": "Educational gamification and challenges connected to it. A five-minute buffer follows the talk.",
    "开场与介绍 / Opening & Introduction": "Opening & Introduction",
    "开场 / Opening": "Opening",
    "圆桌讨论 / Panel": "Panel",
    "讨论 / Panel": "Panel",
    "休息 / Break": "Break",
    "学生报告 / Student Talk": "Student Talk",
    "Mette & Polina 报告 / Mette & Polina’s Talk": "Mette & Polina’s Talk",
    "儿童在游戏与现实生活中的分享行为。报告后预留 5 分钟机动时间。": "Children’s Sharing in Games and Everyday Life. A five-minute buffer follows the talk.",
    "11:00–11:25 CET / 18:00–18:25 北京": "11:00–11:25 CET / 18:00–18:25 Beijing",
    "Antti 报告 / Antti’s Talk": "Antti’s Talk",
    "报告题目待定。": "Talk title to be announced.",
    "观看方式 / How to watch": "How to watch",
    "可通过腾讯会议直接入会（会议号 835-761-847），也可通过 Eventbrite 报名获取 Zoom 链接。": "Register on Eventbrite to receive the Zoom link.",
    "日期与时区 / Date & time": "Date & time",
    "12 月 11 日，斯德哥尔摩时间 09:00–12:00（CET，UTC+1），北京时间 16:00–19:00（UTC+8）。": "11 December, 09:00–12:00 in Stockholm (CET, UTC+1) and 16:00–19:00 in Beijing (UTC+8).",
    "活动语言 / Language": "Language",
    "所有演讲均为英文，并配有中文字幕。\nAll talks are in English, with Chinese subtitles.": "All talks are in English, with Chinese subtitles.",
    "跳至会议内容": "Skip to event content",
    "主要导航": "Main navigation",
    "探索主题": "Explore",
    "演讲者": "Speakers",
    "日程": "Programme",
    "观看直播": "Watch live",
    "章节导航": "Section navigation",
    "教室": "Home",
    "选择主题": "Explore topics",
    "认识演讲者": "Speakers",
    "日程地图": "Programme",
    "出发准备": "Event details",
    "重返课堂": "Watch online",
    "举着黄色游戏卡带的卡通老师": "A cartoon teacher holding a yellow cartridge",
    "改变后的课堂": "Closing illustration",
    "老师授课的教室": "Opening illustration",
    "打开游戏卡带选择": "Explore the game cartridges",
    "查看简介": "View profile",
    "选择日期": "Select a programme date",
    "地图视图": "Map view",
    "列表视图": "List view",
    "日程显示时区": "Programme time zone",
    "斯德哥尔摩 · CET (UTC+1)": "Stockholm · CET (UTC+1)",
    "北京 · CST (UTC+8)": "Beijing · CST (UTC+8)",
    "点选地图中的日程节点": "Select a programme session",
    "进入会场，查看参会须知": "See event details",
    "直播从斯德哥尔摩时间 09:00 / 北京时间 16:00 开始。": "The livestream starts at 09:00 in Stockholm and 16:00 in Beijing.",
    "触碰桌面上的参会物品": "Explore event information",
    "打开地图，查看地点与交通": "How to watch",
    "查看时钟，了解日期与时区": "Date and time zone",
    "翻开笔记本，查看演讲与投稿": "Event language",
    "打开电脑，查看线上参与须知": "About the event",
    "打开直播信息": "Open livestream information",
    "12 月 11 日 · 线上直播": "11 December · Online event",
    "回到故事起点": "Back to top",
    "老式游戏机": "Retro game console",
    "将选中的卡带插入卡槽": "Insert the selected cartridge",
    "游戏机电源": "Console power",
    "看活动环节": "View session",
    "卡带，一次选择一枚": "Select one cartridge",
    "已关机": "Powered off",
    "插入卡带，探索游戏如何融入教育": "Insert a cartridge to explore games in education",
    "报告 / TALK": "TALK",
    "学生报告 / STUDENT TALK": "STUDENT TALK",
    "研究摘要 / Abstract": "Abstract",
    "演讲者简介 / Biographies": "Biographies",
    "查看这场报告": "View this session",
    "个人简介 / Biography": "Biography",
    "添加到日历 .ics": "Add to calendar (.ics)",
    "角色图标": "avatar",
    "A CONFERENCE ON GAMES & EDUCATION": "A CONFERENCE ON GAMES & EDUCATION",
    "游戏与教育 · GAMES IN EDUCATION": "GAMES IN EDUCATION",
    "DATE & TIME": "DATE & TIME",
    "FORMAT & LANGUAGE": "FORMAT & LANGUAGE",
    "GAMES × LEARNING": "GAMES × LEARNING",
    "FOUR VOICES / ONE CONVERSATION": "RESEARCHERS IN CONVERSATION",
    "THE PROGRAMME": "THE PROGRAMME",
    "THE ESSENTIALS": "THE ESSENTIALS",
    "THE CONVERSATION CONTINUES": "THE CONVERSATION CONTINUES",
    "GAMES IN EDUCATION": "GAMES IN EDUCATION",
    "PLAY / LEARN": "PLAY / LEARN",
    "CARTRIDGE SLOT": "CARTRIDGE SLOT",
    "A new perspective on learning.": "A new perspective on learning.",
  },
  "zh": {
    "游戏如何帮助学习？<br><em>How can games help us learn?</em>": "游戏如何帮助学习？",
    "嘉宾介绍<br><em>Speakers</em>": "<em>嘉宾介绍</em>",
    "活动日程<br><em>Programme</em>": "<em>活动日程</em>",
    "12 月 11 日。可切换斯德哥尔摩时间、北京时间或 UTC。": "12 月 11 日。可切换斯德哥尔摩时间、北京时间或 UTC。",
    "观看须知<br><em>Event details</em>": "<em>观看须知</em>",
    "了解本次直播的时间、语言和观看方式。": "了解本次直播的时间、语言和观看方式。",
    "线上直播<br><em>Watch online</em>": "<em>线上直播</em>",
    "12 月 11 日可通过腾讯会议或 Zoom 观看。腾讯会议号 835-761-847，点击下方按钮即可入会；通过 Eventbrite 报名可获取 Zoom 链接。": "12 月 11 日可通过腾讯会议或 Zoom 观看。腾讯会议号 835-761-847，点击下方按钮即可入会；通过 Eventbrite 报名可获取 Zoom 链接。",
    "Games in Education": "游戏与教育",
    "Games in<br><em>Education</em>": "<em>游戏与教育</em>",
    "游戏能不能真正帮助学习？又该怎样帮助学习？": "游戏能不能真正帮助学习？又该怎样帮助学习？",
    "12 月 11 日 · 斯德哥尔摩 09:00–12:00 / 北京 16:00–19:00": "12 月 11 日 · 斯德哥尔摩 09:00–12:00 / 北京 16:00–19:00",
    "腾讯会议和 Zoom 线上直播 · 英文演讲，中文字幕": "腾讯会议和 Zoom 线上直播 · 英文演讲，中文字幕",
    "商业游戏进课堂 / Games in Class": "商业游戏进课堂",
    "刘梦霏 · 课游（Class-i-Game）与游戏素养": "刘梦霏 · 课游（Class-i-Game）与游戏素养",
    "游戏素养只属于青少年玩家吗？刘梦霏主张让教师、家长等“非玩家”也理解游戏，让商业游戏走进日常课堂，推动社会从“防沉迷”走向“游戏育人”。": "游戏素养只属于青少年玩家吗？刘梦霏主张让教师、家长等“非玩家”也理解游戏，让商业游戏走进日常课堂，推动社会从“防沉迷”走向“游戏育人”。",
    "游戏化教育 / Gamification": "游戏化教育",
    "Daniel Cermak-Sassenrath · 教育游戏化及其挑战": "Daniel Cermak-Sassenrath · 教育游戏化及其挑战",
    "教育游戏化能为学习带来什么？放进真实的教学场景，它又会遇到哪些挑战？": "教育游戏化能为学习带来什么？放进真实的教学场景，它又会遇到哪些挑战？",
    "游戏设计与学习 / Game Design": "游戏设计与学习",
    "Antti Koskinen · 学习游戏的设计与学习体验": "Antti Koskinen · 学习游戏的设计与学习体验",
    "学习游戏及其设计，如何影响学习者的动机、情感体验和个体学习过程？Antti 从游戏式学习的实验研究出发展开讨论。": "学习游戏及其设计，如何影响学习者的动机、情感体验和个体学习过程？Antti 从游戏式学习的实验研究出发展开讨论。",
    "学生研究 / Student Research": "学生研究",
    "刘梦霏 Liu Mengfei": "刘梦霏",
    "北京师范大学艺术与传媒学院 · 游戏的人档案馆馆长\nSchool of Arts and Communication, Beijing Normal University · Curator, 游戏的人档案馆 Homo Ludens Archive": "北京师范大学艺术与传媒学院 · 游戏的人档案馆馆长",
    "北京师范大学艺术与传媒学院数字媒体系讲师、硕士生导师，游戏研究学者，兼任“游戏的人档案馆”馆长\n\n研究聚焦于游戏史、游戏文化、游戏素养教育及游戏化学习设计。针对数字时代教育面临的挑战，她提出游戏素养不仅关乎青少年玩家，更应覆盖教师、家长等“非玩家”群体，推动社会从“单向防沉迷与限制”转向“建设性的游戏育人”。在实践层面，她发起了“游戏育人工作坊”，与高校学生及一线教师共同探索商业游戏在日常课堂中的教育应用与教案开发。\n\nLecturer and Master’s Supervisor, Department of Digital Media, School of Arts and Communication, Beijing Normal University; Game Studies Scholar; Curator, 游戏的人档案馆 Homo Ludens Archive\n\nHer research focuses on game history, game culture, game literacy, and game-based learning design. Addressing the challenges of education in the digital age, she advocates expanding game literacy beyond young players to include \"non-players\" such as teachers and parents—shifting public discourse from one-way restriction toward constructive educational engagement. In practice, she initiated the Games in Education Workshop, working alongside university students and practicing teachers to explore the classroom integration of commercial games and co-develop lesson plans.": "北京师范大学艺术与传媒学院数字媒体系讲师、硕士生导师，游戏研究学者，兼任“游戏的人档案馆”馆长\n\n研究聚焦于游戏史、游戏文化、游戏素养教育及游戏化学习设计。针对数字时代教育面临的挑战，她提出游戏素养不仅关乎青少年玩家，更应覆盖教师、家长等“非玩家”群体，推动社会从“单向防沉迷与限制”转向“建设性的游戏育人”。在实践层面，她发起了“游戏育人工作坊”，与高校学生及一线教师共同探索商业游戏在日常课堂中的教育应用与教案开发。",
    "报告题目待定 / To be announced": "报告题目待定",
    "09:05–09:35 CET / 16:05–16:35 北京": "09:05–09:35 CET / 16:05–16:35 北京",
    "教师、硕士生导师 / Lecturer and master’s supervisor": "教师、硕士生导师",
    "Daniel Cermak-Sassenrath": "Daniel Cermak-Sassenrath",
    "Uppsala University, Department of Game Design（乌普萨拉大学游戏设计系）": "乌普萨拉大学游戏设计系",
    "研究游戏设计与教育游戏，曾参与欧盟 H2020 CHARMING 项目，和化工教育学者合作开发教育游戏，并探索让学生自己设计游戏的教学方式。\n\nResearches game design and educational games. He took part in the EU H2020 project CHARMING, developing educational games with chemical engineering educators, and explores teaching approaches in which students design their own games.": "研究游戏设计与教育游戏，曾参与欧盟 H2020 CHARMING 项目，和化工教育学者合作开发教育游戏，并探索让学生自己设计游戏的教学方式。",
    "Educational gamification and challenges connected to it": "教育游戏化及其挑战",
    "09:40–10:10 CET / 16:40–17:10 北京": "09:40–10:10 CET / 16:40–17:10 北京",
    "研究者 / Researcher": "研究者",
    "Antti Koskinen": "Antti Koskinen",
    "Tampere University（芬兰坦佩雷大学）": "芬兰坦佩雷大学",
    "研究游戏式学习（game-based learning）的设计，用实验检验具体的游戏设计怎样影响学生的学习和动机，涉及情感化设计、难度自适应以及用游戏帮助中学生理解 AI 伦理等课题。\n\nResearches the design of game-based learning, using experiments to test how specific game design choices affect students' learning and motivation. Topics include emotional design, difficulty adaptation, and a game that helps secondary-school students understand AI ethics.": "研究游戏式学习（game-based learning）的设计，用实验检验具体的游戏设计怎样影响学生的学习和动机，涉及情感化设计、难度自适应以及用游戏帮助中学生理解 AI 伦理等课题。",
    "11:30–12:00 CET / 18:30–19:00 北京": "11:30–12:00 CET / 18:30–19:00 北京",
    "刘梦霏报告 / Liu Mengfei Talk": "刘梦霏报告",
    "报告 / Talk": "报告",
    "报告题目待定。报告后预留 5 分钟机动时间。": "报告题目待定。报告后预留 5 分钟机动时间。",
    "腾讯会议 / Zoom 线上直播": "腾讯会议 / Zoom 线上直播",
    "Daniel 报告 / Daniel’s Talk": "Daniel 报告",
    "Educational gamification and challenges connected to it。报告后预留 5 分钟机动时间。": "教育游戏化及其挑战。报告后预留 5 分钟机动时间。",
    "开场与介绍 / Opening & Introduction": "开场与介绍",
    "开场 / Opening": "开场",
    "圆桌讨论 / Panel": "圆桌讨论",
    "讨论 / Panel": "讨论",
    "休息 / Break": "休息",
    "学生报告 / Student Talk": "学生报告",
    "Mette & Polina 报告 / Mette & Polina’s Talk": "Mette & Polina 报告",
    "Antti 报告 / Antti’s Talk": "Antti 报告",
    "报告题目待定。": "报告题目待定。",
    "观看方式 / How to watch": "观看方式",
    "可通过腾讯会议直接入会（会议号 835-761-847），也可通过 Eventbrite 报名获取 Zoom 链接。": "可通过腾讯会议直接入会（会议号 835-761-847），也可通过 Eventbrite 报名获取 Zoom 链接。",
    "日期与时区 / Date & time": "日期与时区",
    "12 月 11 日，斯德哥尔摩时间 09:00–12:00（CET，UTC+1），北京时间 16:00–19:00（UTC+8）。": "12 月 11 日，斯德哥尔摩时间 09:00–12:00（CET，UTC+1），北京时间 16:00–19:00（UTC+8）。",
    "活动语言 / Language": "活动语言",
    "所有演讲均为英文，并配有中文字幕。\nAll talks are in English, with Chinese subtitles.": "所有演讲均为英文，并配有中文字幕。",
    "跳至会议内容": "跳至会议内容",
    "主要导航": "主要导航",
    "探索主题": "探索主题",
    "演讲者": "演讲者",
    "日程": "日程",
    "观看直播": "观看直播",
    "章节导航": "章节导航",
    "教室": "教室",
    "选择主题": "选择主题",
    "认识演讲者": "认识演讲者",
    "日程地图": "日程地图",
    "出发准备": "出发准备",
    "重返课堂": "重返课堂",
    "举着黄色游戏卡带的卡通老师": "举着黄色游戏卡带的卡通老师",
    "改变后的课堂": "改变后的课堂",
    "老师授课的教室": "老师授课的教室",
    "打开游戏卡带选择": "打开游戏卡带选择",
    "查看简介": "查看简介",
    "选择日期": "选择日期",
    "地图视图": "地图视图",
    "列表视图": "列表视图",
    "日程显示时区": "日程显示时区",
    "斯德哥尔摩 · CET (UTC+1)": "斯德哥尔摩 · CET (UTC+1)",
    "北京 · CST (UTC+8)": "北京 · CST (UTC+8)",
    "点选地图中的日程节点": "点选地图中的日程节点",
    "进入会场，查看参会须知": "进入会场，查看参会须知",
    "直播从斯德哥尔摩时间 09:00 / 北京时间 16:00 开始。": "直播从斯德哥尔摩时间 09:00、北京时间 16:00 开始。",
    "触碰桌面上的参会物品": "触碰桌面上的参会物品",
    "打开地图，查看地点与交通": "观看方式",
    "查看时钟，了解日期与时区": "日期与时区",
    "翻开笔记本，查看演讲与投稿": "活动语言",
    "打开电脑，查看线上参与须知": "活动介绍",
    "打开直播信息": "打开直播信息",
    "12 月 11 日 · 线上直播": "12 月 11 日 · 线上直播",
    "回到故事起点": "回到故事起点",
    "老式游戏机": "老式游戏机",
    "将选中的卡带插入卡槽": "将选中的卡带插入卡槽",
    "游戏机电源": "游戏机电源",
    "看活动环节": "看活动环节",
    "卡带，一次选择一枚": "卡带，一次选择一枚",
    "已关机": "已关机",
    "插入卡带，探索游戏如何融入教育": "插入卡带，探索游戏如何融入教育",
    "报告 / TALK": "报告",
    "学生报告 / STUDENT TALK": "学生报告",
    "研究摘要 / Abstract": "研究摘要",
    "演讲者简介 / Biographies": "演讲者简介",
    "查看这场报告": "查看这场报告",
    "个人简介 / Biography": "演讲者简介",
    "添加到日历 .ics": "添加到日历 .ics",
    "角色图标": "角色图标",
    "A CONFERENCE ON GAMES & EDUCATION": "游戏与教育研讨会",
    "游戏与教育 · GAMES IN EDUCATION": "游戏与教育",
    "DATE & TIME": "日期与时间",
    "FORMAT & LANGUAGE": "形式与语言",
    "GAMES × LEARNING": "游戏与学习",
    "FOUR VOICES / ONE CONVERSATION": "研究者对话",
    "THE PROGRAMME": "会议安排",
    "THE ESSENTIALS": "参会信息",
    "THE CONVERSATION CONTINUES": "继续对话",
    "GAMES IN EDUCATION": "游戏与教育",
    "PLAY / LEARN": "玩中学",
    "CARTRIDGE SLOT": "卡槽",
    "A new perspective on learning.": "从游戏重新看待学习。",
  }
};

let theme = 0;
let speaker = 0;
let day = 1;
let sessionId = data.sessions[0].id;
let zone = 'Europe/Stockholm';
let mapList = true;

const chapters = [['classroom', '教室'], ['games', '选择主题'], ['speakers', '认识演讲者'],
  ['schedule', '日程地图'], ['prepare', '出发准备'], ['register', '重返课堂']];
// Values are either keys of the copy table above or {en, zh} objects from content.json.
const tr = value => value && typeof value === 'object' ? (locale === 'en' ? value.en : value.zh)
  : Object.hasOwn(copy[locale], value) ? copy[locale][value] : value;
const local = (english, chinese) => locale === 'en' ? english : chinese;
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const esc = value => escapeHTML(tr(value));
const headingText = value => esc(value).replace(/&lt;br&gt;/g, ' ').replace(/&lt;\/?em&gt;/g, '');
function external(value) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch { return ''; }
}

function imageSource(configured, fallback) {
  const valid = /^(https?:\/\/|data:image\/(png|jpeg|webp|gif);base64,|\.{0,2}\/|[a-z0-9_-]+\.(png|jpe?g|webp|gif)$)/i;
  return escapeHTML(valid.test(configured) ? configured : fallback);
}

function cartridgeImage(index) {
  return `<img class="studio-mascot" src="${assets.cartridges[index]}" alt="" draggable="false" width="74" height="74">`;
}

function cart(item, index) {
  const palette = ['coral', 'mint', 'sky', 'yellow'];
  const subtitle = local(
    ['Liu Mengfei', 'Daniel Cermak-Sassenrath', 'Antti Koskinen', 'Mette & Polina'][index],
    item.name.split(' / ')[1]
  );
  return `<button type="button" class="cart cartridge cart-${palette[index]}" data-theme="${index}" aria-pressed="false">
    <span class="cart-label">${cartridgeImage(index)}<strong>${esc(item.name)}</strong><small>${escapeHTML(subtitle)}</small></span>
    <span class="ridges" aria-hidden="true"></span>
  </button>`;
}

function propArt(item) {
  const glyphs = {
    map:'<rect x="12" y="15" width="40" height="30" rx="7" fill="#ecaadd"/><path d="m27 24 13 6-13 7Z" fill="#482d4b"/><path d="M25 51h14" stroke="#fbd6ee" stroke-width="4" stroke-linecap="round"/>',
    clock:'<rect x="12" y="16" width="40" height="35" rx="6" fill="#e8a3bc"/><path d="M12 26h40" stroke="#56344e" stroke-width="4"/><path d="M23 13v7m18-7v7" stroke="#fff0dc" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="38" r="6" fill="#643b5a"/>',
    book:'<path d="M8 15h35a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H26l-12 9v-9a6 6 0 0 1-6-6Z" fill="#c8a5f3"/><path d="M19 25h20m-20 7h14" stroke="#4c3964" stroke-width="3" stroke-linecap="round"/>',
    laptop:'<rect x="12" y="14" width="40" height="36" rx="7" fill="#edafc7"/><path d="M23 27h19m-19 7h15m-15 7h10" stroke="#633954" stroke-width="3" stroke-linecap="round"/><path d="m45 10 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="#ffe2ea"/>'
  };
  return `<svg viewBox="0 0 64 64" aria-hidden="true">${glyphs[item]}</svg>`;
}
function agendaIcon(id) {
  const icons = {
    opening:'<path d="M5 21V4h12l-2.5 4L17 12H5"/>',
    liu:'<rect x="8" y="6" width="8" height="12" rx="4"/><path d="M5 13a7 7 0 0 0 14 0m-7 7v3"/>',
    daniel:'<path d="m12 3 9 5v9l-9 5-9-5V8Zm0 10 9-5m-9 5L3 8m9 5v9"/>',
    panel:'<path d="M3 5h14v9h-7l-4 4v-4H3Zm14 4h4v10h-4l-3 3v-4h-3"/>',
    break:'<path d="M4 10h12v5a6 6 0 0 1-12 0Zm12 1h2a3 3 0 1 1 0 6h-2M7 3v4m5-4v4M3 22h17"/>',
    student:'<path d="m2 10 10-5 10 5-10 5Zm4 3v4c3 3 9 3 12 0v-4m4-3v7"/>',
    antti:'<path d="M9 3h6m-5 1v7l-5 8a1.5 1.5 0 0 0 1 2h12a1.5 1.5 0 0 0 1-2l-5-8V4M8 16h8"/>'
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[id] || icons.liu}</svg>`;
}

function heading(label, title, description) {
  return `<div class="section-heading">
    <div><p class="eyebrow">${label}</p><h2>${headingText(title)}</h2></div>
    <p>${esc(description)}</p>
  </div>`;
}

function heroMarkup(conference) {
  const [date, times] = tr(conference.date).split(' · ');
  const about = local(conference.aboutEn, conference.aboutZh);
  const eventbrite = external(conference.registrationUrl);
  return `<section class="hero" id="classroom" tabindex="-1">
    <div class="wrap hero-inner">
      <div class="hero-copy">
        <p class="eyebrow"><span class="square" aria-hidden="true"></span>${local('Online and in person', '游戏与教育')}</p>
        <h1 lang="en">${escapeHTML(conference.heroTitle).replace('&lt;br&gt;', '<br>').replace('&lt;em&gt;', '<span>').replace('&lt;/em&gt;', '</span>')}</h1>
        <p class="question">${esc(conference.heroText).replace(local('? If', '？又'), local('?<br>If', '？<br>又'))}</p>
        <dl class="event-meta">
          <div><dt>${local('Date & time', '活动时间')}</dt><dd><strong>${escapeHTML(date)}</strong><br>${escapeHTML(times)}</dd></div>
          <div>
            <dt>${local('Join online', '线上参与')}</dt>
            <dd>
              ${esc(conference.location)}
              ${eventbrite ? `<a class="event-meta-link" href="${escapeHTML(eventbrite)}" target="_blank" rel="noopener">${local('Register on Eventbrite', '通过 Eventbrite 报名')} ↗</a>` : ''}
            </dd>
          </div>
          <div><dt>${local('Join in person', '线下参与')}</dt><dd><strong>${esc(conference.venue.time)}</strong><br>${esc(conference.venue.address)}</dd></div>
        </dl>
      </div>
      <div class="hero-media">
        <img src="${imageSource(conference.classroomImage, assets.hero)}" alt="${local('A teacher and children doing a classroom activity together', '老师和孩子在教室里围桌开展学习活动')}" fetchpriority="high">
        <div class="hero-edge" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <a class="explore-link" href="#games">${tr('探索主题')} <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </section>
  <section class="about" id="about" tabindex="-1">
    <div class="wrap about-inner">
      <div><p class="eyebrow">${local('The event', 'About the event')}</p><h2>${local('About the event', '活动简介')}</h2></div>
      <div class="body-copy">${about.split('\n\n').map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join('')}</div>
    </div>
  </section>`;
}

function arcadeMarkup() {
  return `<div class="arcade" data-interactive>
    <div class="console" role="group" aria-label="${tr('老式游戏机')}">
      <div class="monitor">
        <div class="screen" id="theme-detail" role="status" aria-live="polite"></div>
        <div class="monitor-trim" aria-hidden="true"><span>PLAY / LEARN</span><span class="indicator"></span></div>
      </div>
      <div class="console-base">
        <button type="button" class="slot arcade-slot" id="arcade-slot" aria-label="${tr('将选中的卡带插入卡槽')}"><span id="slot-label"></span></button>
        <div class="console-controls">
          <button class="power" id="arcade-power" type="button" aria-label="${tr('游戏机电源')}" aria-pressed="true"></button>
          <span class="ports" aria-hidden="true"><i></i><i></i></span>
          <button class="start" id="arcade-start" type="button" aria-label="START · ${tr('看活动环节')}" disabled>START</button>
        </div>
      </div>
    </div>
    <div class="cartridges" role="group" aria-label="${tr('卡带，一次选择一枚')}">${data.themes.map(cart).join('')}</div>
  </div>
  <details class="interactive-fallback" open>
    <summary>${local('Browse the research themes', '浏览研究主题')}</summary>
    ${data.themes.map((theme, index) => {
      const profile = data.speakers[index];
      return `<details class="quick-item"><summary>${esc(theme.name)}</summary>
        <p>${esc(theme.description)}</p><a href="#speaker-${profile.session}">${local('View details', '查看详情')} →</a>
      </details>`;
    }).join('')}
  </details>`;
}

function speakerPortrait(profile) {
  if (profile.members) {
    return `<span class="portrait portrait-group">${profile.members.map(member =>
      `<span class="portrait-half portrait-${member.id}"><img src="${assets.portraits[member.id]}" alt="" loading="lazy" width="128" height="256"></span>`).join('')}</span>`;
  }
  return `<span class="portrait portrait-${profile.session}"><img src="${imageSource(profile.photo, assets.portraits[profile.session])}" alt="" loading="lazy" width="256" height="256"></span>`;
}

function paragraphs(value) {
  return tr(value).split('\n\n').map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join('');
}

function speakerAbout(profile) {
  if (!profile.members) {
    return `<details class="bio-row">
      <summary>${tr('个人简介 / Biography')}</summary>
      ${paragraphs(profile.bio)}
      ${profile.abstract ? `<p>${esc(profile.abstract)}</p>` : ''}
    </details>`;
  }
  return `<details class="bio-row">
      <summary>${tr('研究摘要 / Abstract')}</summary>
      ${paragraphs(profile.abstract)}
    </details>
    <details class="bio-row">
      <summary>${tr('演讲者简介 / Biographies')}</summary>
      ${paragraphs(profile.bio)}
      <div class="member-grid">${profile.members.map(member => `<div class="member">
        <span class="member-portrait portrait-${member.id}"><img src="${assets.portraits[member.id]}" alt="" loading="lazy" width="96" height="96"></span>
        <div><strong>${escapeHTML(member.name)}</strong>${paragraphs(member.bio)}</div>
      </div>`).join('')}</div>
    </details>`;
}

function speakerCards() {
  const institutions = [
    local('Beijing Normal University', '北京师范大学'),
    local('Uppsala University', '乌普萨拉大学'),
    local('Tampere University', '芬兰坦佩雷大学')
  ];
  return `${data.speakers.map((profile, index) => `<input type="radio" name="speaker" class="speaker-choice" id="speaker-choice-${profile.session}" data-speaker="${index}" aria-controls="speaker-${profile.session}">`).join('')}
  <div class="speaker-grid" role="group" aria-label="${tr('演讲者')}">
    ${data.speakers.map((profile, index) => `<label class="speaker cast-member${profile.members ? ' speaker-group' : ''}" for="speaker-choice-${profile.session}">
      ${speakerPortrait(profile)}
      <span class="speaker-label"><strong>${esc(profile.name)}</strong><small>${profile.institution ? esc(profile.institution) : institutions[index]}</small></span>
    </label>`).join('')}
  </div>
  <div class="speaker-panels">${data.speakers.map((profile, index) => `<article class="speaker-detail" id="speaker-${profile.session}" data-speaker-panel="${index}"${index === speaker ? ' data-selected' : ''}>
    <div><h3>${esc(profile.name)}</h3><p>${esc(profile.affiliation)}</p></div>
    <div><p class="eyebrow">${tr(profile.members ? '学生报告 / STUDENT TALK' : '报告 / TALK')}</p><h4>${esc(profile.title)}</h4></div>
    <a href="#programme-${profile.session}" data-speaker-session="${profile.session}"><strong>${tr('查看这场报告')} ↗</strong><small>${esc(profile.time)}</small></a>
    ${speakerAbout(profile)}
  </article>`).join('')}</div>`;
}

const practicalObjects = [
  ['map', '观看方式', 'How to watch'],
  ['clock', '日期与时区', 'Date and time zone'],
  ['book', '活动语言', 'Event language'],
  ['laptop', '活动介绍', 'About the event', 'about']
];

function practicalMarkup(story) {
  return `<section class="prepare" id="prepare" tabindex="-1"><div class="wrap">
    ${heading(local('Plan your visit', 'Event details'), story.prepTitle, story.prepText)}
    <div class="practical">
      <div class="prep-side">
        <img src="${assets.notebook}" alt="${local('Game pieces and a notebook on an orange table', '橙色桌面上的棋子、笔记本和彩笔')}" loading="lazy">
        <div class="objects" role="group" aria-label="${tr('触碰桌面上的参会物品')}">
          ${practicalObjects.map(([icon, zh, en, section], index) => {
            const label = local(en, zh);
            const target = section ? `#${section}` : `#info-copy-${index}`;
            return `<a class="object" href="${target}" aria-label="${label}" title="${label}">${propArt(icon)}</a>`;
          }).join('')}
        </div>
      </div>
      <div class="practical-list">
        ${data.practical.map((item, index) => `<details id="info-${index}" ${index === 0 ? 'open' : ''}>
          <summary>${esc(item.title)}</summary><p id="info-copy-${index}">${esc(item.text)}</p>
        </details>`).join('')}
      </div>
    </div>
  </div></section>`;
}

function liveMarkup(conference, story) {
  const eventbrite = external(conference.registrationUrl);
  const tencent = external(conference.tencentMeetingUrl);
  const registration = eventbrite
    ? `<a class="button" href="${escapeHTML(eventbrite)}" target="_blank" rel="noopener">${local('Register on Eventbrite', '通过 Eventbrite 报名')}</a>`
    : '';
  const stream = tencent
    ? `<a class="button" href="${escapeHTML(tencent)}" target="_blank" rel="noopener">进入腾讯会议</a>${conference.tencentMeetingId ? `<span class="live-note">会议号 ${escapeHTML(conference.tencentMeetingId)}</span>` : ''}`
    : '';
  return `<section class="live" id="register" tabindex="-1"><div class="wrap live-inner">
    <img src="${imageSource(conference.finaleImage, assets.building)}" alt="${local('Children working with a building kit', '孩子们使用积木套件')}" loading="lazy">
    <div><p class="eyebrow">${local('Zoom', '腾讯会议 / Zoom')}</p><h2>${headingText(story.finalTitle)}</h2>
      <p>${esc(story.finalText)}</p>
      <div class="live-links">${registration}${local('', stream)}</div>
    </div>
  </div></section>`;
}

function eventMarkup() {
  const {conference, story} = data;
  return `
    ${heroMarkup(conference)}
    <section class="games" id="games" tabindex="-1"><div class="wrap">
      ${heading('Games × Learning', story.selectionTitle, story.selectionText)}
      ${arcadeMarkup()}
    </div></section>
    <section class="speakers" id="speakers" tabindex="-1"><div class="wrap">
      ${heading(local('Meet the researchers', 'Speakers'), story.speakerTitle, story.speakerText)}
      ${speakerCards()}
    </div></section>
    <section class="schedule" id="schedule" tabindex="-1"><div class="wrap">
      ${heading(local('11 December', 'Programme'), story.mapTitle, story.mapText)}
      <div class="agenda-toolbar" data-interactive>
        <div id="days" role="group" aria-label="${tr('选择日期')}"></div>
        <div>
          <button type="button" id="toggle-map" aria-pressed="${mapList}">${tr(mapList ? '地图视图' : '列表视图')}</button>
          <select id="timezone" aria-label="${tr('日程显示时区')}">
            <option value="Europe/Stockholm">${tr('斯德哥尔摩 · CET (UTC+1)')}</option>
            <option value="Asia/Shanghai">${tr('北京 · CST (UTC+8)')}</option>
            <option value="UTC">UTC</option>
          </select>
        </div>
      </div>
      <div class="agenda quest-layout" data-interactive>
        <div class="agenda-list map" id="quest-map" role="group" aria-label="${tr('点选地图中的日程节点')}"></div>
        <article class="agenda-detail session" id="session-detail" tabindex="-1"></article>
      </div>
      ${programmeFallback()}
      <div class="venue">
        <a class="venue-object" href="#prepare" aria-label="${tr('进入会场，查看参会须知')}" title="${tr('进入会场，查看参会须知')}"><img src="${assets.venue}" alt="" width="49" height="49"></a>
        <p>${tr('直播从斯德哥尔摩时间 09:00 / 北京时间 16:00 开始。')}</p>
      </div>
    </div></section>`;
}

function detailsMarkup() {
  const {conference, story} = data;
  return `${practicalMarkup(story)}
    ${liveMarkup(conference, story)}`;
}

function render() {
  $('#event-content').innerHTML = eventMarkup();
  $('#event-details').innerHTML = detailsMarkup();
  $$('.interactive-fallback').forEach(details => { details.open = false; });
  $('footer')?.remove();
  $('#main').insertAdjacentHTML('afterend', `<footer class="wrap footer">
    <strong>Games in Education</strong><span>${tr('12 月 11 日 · 线上直播')}</span>
    <a href="#classroom">${tr('回到故事起点')} ↑</a>
  </footer>`);
  $('.rail').innerHTML = chapters.map(([id, label]) => `<a href="#${id}" title="${tr(label)}" aria-label="${tr(label)}"></a>`).join('');
  bind();
  renderTheme();
  renderSpeaker();
  renderMap();
  onScroll();
}

let arcadeOn = true;
let insertedTheme = null;
let cartridgeChosen = false;
let cancelCartridgeDrag;

function renderTheme() {
  const slot = $('#arcade-slot');
  const current = data.themes[insertedTheme];
  $('#arcade-power').setAttribute('aria-pressed', arcadeOn);
  $('#arcade-start').disabled = !arcadeOn || !current;
  slot.classList.toggle('has-cart', Boolean(current));
  $('#slot-label').innerHTML = current
    ? `${cartridgeImage(insertedTheme)}${esc(current.name)}`
    : local('Insert cartridge here', '将卡带放入这里');
  $('.indicator').toggleAttribute('hidden', !arcadeOn);
  const screen = $('#theme-detail');
  screen.classList.toggle('has-theme', Boolean(current) && arcadeOn);
  if (!arcadeOn) {
    screen.innerHTML = `<span class="screen-off">${tr('已关机')}</span>`;
  } else if (!current) {
    screen.innerHTML = `<div class="screen-copy"><h3>${local('Choose a cartridge', '选择一枚卡带')}</h3>
      <p>${local('Insert it into the slot to explore a topic.', '把卡带放入卡槽，探索它的主题。')}</p></div>
      <span class="screen-cartridge" aria-hidden="true"></span>`;
  } else {
    screen.innerHTML = `<div class="screen-copy"><h3>${esc(current.name)}</h3>
      <p class="screen-source">${esc(current.subtitle)}</p><p>${esc(current.description)}</p></div>
      <div class="screen-art">${cartridgeImage(insertedTheme)}</div>`;
  }
  $$('[data-theme]').forEach((button, index) => {
    button.setAttribute('aria-pressed', cartridgeChosen && index === theme);
  });
}

function bindArcade() {
  cancelCartridgeDrag?.();
  $$('.slot-drag-ghost').forEach(ghost => ghost.remove());
  const slot = $('#arcade-slot');
  const insert = index => {
    theme = index;
    cartridgeChosen = true;
    insertedTheme = index;
    arcadeOn = true;
    renderTheme();
  };
  $('#arcade-power').onclick = () => { arcadeOn = !arcadeOn; renderTheme(); };
  slot.onclick = () => { if (cartridgeChosen) insert(theme); else $$('[data-theme]')[0]?.focus(); };
  $$('[data-theme]').forEach(button => {
    const index = Number(button.dataset.theme);
    let pointer = null;
    let dragged = false;
    let listeners = null;
    button.onclick = event => {
      if (dragged && event.detail) return;
      theme = index;
      cartridgeChosen = true;
      renderTheme();
      slot.focus({preventScroll:true});
    };
    button.onpointerdown = event => {
      if (event.button !== 0 || event.isPrimary === false) return;
      cancelCartridgeDrag?.();
      dragged = false;
      pointer = { id:event.pointerId, x:event.clientX, y:event.clientY };
      listeners = new AbortController();
      const options = {signal: listeners.signal};
      cancelCartridgeDrag = () => finish(null, false);
      document.addEventListener('pointermove', move, options);
      document.addEventListener('pointerup', event => finish(event, true), options);
      document.addEventListener('pointercancel', event => finish(event, false), options);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) finish(null, false);
      }, options);
      button.addEventListener('lostpointercapture', event => finish(event, false), options);
      window.addEventListener('blur', cancelCartridgeDrag, options);
      window.addEventListener('pagehide', cancelCartridgeDrag, options);
      if (button.setPointerCapture) button.setPointerCapture(event.pointerId);
    };
    button.ondragstart = event => event.preventDefault();
    // Dropping anywhere on the console (screen or base) inserts the cartridge.
    // The bottom margin stays small so a cartridge dropped back in its row is not inserted.
    const consoleBox = $('.console');
    const overSlot = event => {
      const box = consoleBox.getBoundingClientRect();
      return event.clientX >= box.left - 32 && event.clientX <= box.right + 32 && event.clientY >= box.top - 32 && event.clientY <= box.bottom + 8;
    };
    function move(event) {
      if (!pointer || event.pointerId !== pointer.id) return;
      if (event.pointerType === 'mouse' && !(event.buttons & 1)) {
        finish(event, false);
        return;
      }
      const offsetX = event.clientX - pointer.x;
      const offsetY = event.clientY - pointer.y;
      if (!dragged) {
        if (Math.hypot(offsetX, offsetY) < 8) return;
        dragged = true;
        button.classList.add('is-dragging');
        slot.classList.add('is-target');
      }
      button.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
      const over = overSlot(event);
      slot.classList.toggle('is-over', over);
      consoleBox.classList.toggle('is-over', over);
    }
    function finish(event, drop) {
      if (!pointer || (event && event.pointerId !== pointer.id)) return;
      const shouldInsert = drop && dragged && overSlot(event);
      pointer = null;
      listeners.abort();
      listeners = null;
      cancelCartridgeDrag = null;
      button.style.removeProperty('transform');
      button.classList.remove('is-dragging');
      slot.classList.remove('is-target','is-over');
      consoleBox.classList.remove('is-over');
      if (shouldInsert) insert(index);
    }
  });
  $('#arcade-start').onclick = () => {
    if (!arcadeOn || insertedTheme === null) return;
    speaker = Math.min(insertedTheme,data.speakers.length-1);
    renderSpeaker();
    travel('speakers');
  };
}

function renderSpeaker() {
  $(`[data-speaker="${speaker}"]`).checked = true;
}

function setHash(id) {
  try { history.replaceState(null, '', '#' + id); } catch {}
}

function travel(id) {
  const target = $('#' + id);
  if (!target) return;
  setHash(id);
  target.focus({preventScroll: true});
  target.scrollIntoView({block: 'start'});
}

function time(value, timeZone = zone) {
  return new Intl.DateTimeFormat(local('en-GB', 'zh-CN'), {
    timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).format(new Date(value));
}

const timezones = { 'Europe/Stockholm': '斯德哥尔摩 · CET (UTC+1)', 'Asia/Shanghai': '北京 · CST (UTC+8)', UTC: 'UTC' };
function programmeFallback() {
  return `<details class="interactive-fallback" open>
    <summary>${local('Full schedule in all time zones', '查看各时区完整日程')}</summary>
    ${data.sessions.map(session => `<details class="quick-item">
      <summary>${esc(session.title)}</summary>
      <div id="programme-${session.id}">
        ${session.speaker ? `<p>${esc(session.speaker)}</p>` : ''}
        ${session.abstract ? `<p>${esc(session.abstract)}</p>` : ''}
        <ul class="quick-times">${Object.entries(timezones).map(([timeZone, label]) =>
          `<li>${esc(label)} · ${time(session.start, timeZone)}–${time(session.end, timeZone)}</li>`).join('')}</ul>
        ${speakerLink(session, '')}
        <a class="calendar" download="games-in-education-${session.id}.ics" href="data:text/calendar;charset=utf-8,${encodeURIComponent(calendarText(session))}">${tr('添加到日历 .ics')}</a>
      </div>
    </details>`).join('')}
  </details>`;
}

let portraitProgramme;

function speakerLink(session, className) {
  if (!data.speakers.some(profile => profile.session === session.id)) return '';
  return `<a${className ? ` class="${className}"` : ''} href="#speaker-${session.id}">${local('About the speaker', '查看演讲者简介')} →</a>`;
}

function renderMap() {
  const focus = document.activeElement.dataset;
  const detail = $('#session-detail');
  const agenda = $('#quest-map');
  $('.quest-layout').append(detail);
  const days = [...new Set(data.sessions.map(session => session.day))];
  if (!days.includes(day)) day = days[0];
  const dayPicker = $('#days');
  dayPicker.hidden = days.length < 2;
  dayPicker.innerHTML = dayPicker.hidden ? '' : days.map(value => `<button type="button" data-day="${value}" aria-pressed="${day === value}">
    ${local('Day ', '第 ')}${String(value).padStart(2, '0')}${local('', ' 天')}</button>`).join('');
  $$('[data-day]').forEach(button => {
    button.onclick = () => {
      day = Number(button.dataset.day);
      sessionId = data.sessions.find(session => session.day === day).id;
      renderMap();
    };
  });
  const sessions = data.sessions.filter(session => session.day === day);
  if (!sessions.some(session => session.id === sessionId)) sessionId = sessions[0].id;
  $('#timezone').value = zone;
  const points = sessions.map((_, index) => [
    sessions.length === 1 ? 50 : 14 + index / (sessions.length - 1) * 72,
    index % 2 ? 31 : 68
  ]);
  agenda.classList.toggle('list', mapList);
  const route = points.map(([x, y], index) => `${index ? 'L' : 'M'}${x} ${y}`).join(' ');
  agenda.innerHTML = `<svg class="map-route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <path d="${route}" fill="none" stroke="#9eaca1" stroke-width="2" stroke-dasharray="5 5" vector-effect="non-scaling-stroke"/>
    <path d="M5 72Q13 85 24 76T46 84t26-10 22 3v15H5Z M6 18Q16 4 29 17t26-3 22 4 17-3v8H6Z" fill="#d8e1d5"/>
  </svg>` + sessions.map((session, index) => {
    const [x, y] = points[index];
    return `<button type="button" class="map-node" aria-controls="session-detail" data-session="${escapeHTML(session.id)}"
      aria-pressed="${sessionId === session.id}" style="left:${x}%;top:${y}%">
      <i aria-hidden="true">${agendaIcon(session.id)}</i><span>${esc(session.title)}</span><small>${time(session.start)}</small>
    </button>`;
  }).join('');
  $$('[data-session]', agenda).forEach(button => {
    button.onclick = () => { sessionId = button.dataset.session; renderMap(); };
  });
  const session = sessions.find(item => item.id === sessionId);
  detail.innerHTML = `<p class="eyebrow">${esc(session.format)}</p><h3>${esc(session.title)}</h3>
    ${session.abstract ? `<p>${esc(session.abstract)}</p>` : ''}
    <p class="session-meta">${session.speaker ? `${esc(session.speaker)}<br>` : ''}
      ${time(session.start)}–${time(session.end)} · ${tr(timezones[zone])}<br>${esc(session.place)}
    </p>
    ${speakerLink(session, 'speaker-link')}
    <button class="calendar" type="button" id="calendar-download">${tr('添加到日历 .ics')}</button>`;
  $('#calendar-download').onclick = () => downloadCalendar(session);
  const selected = $$('[data-session]', agenda).find(button => button.dataset.session === sessionId);
  if (mapList && portraitProgramme.matches) selected.after(detail);
  if (focus.day) $$('[data-day]').find(button => button.dataset.day === focus.day)?.focus({preventScroll: true});
  if (focus.session) $$('[data-session]', agenda).find(button => button.dataset.session === focus.session)?.focus({preventScroll: true});
}

function calendarText(session) {
  const stamp = value => new Date(value).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const ice = value => String(value).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Games in Education//Programme//EN', 'BEGIN:VEVENT',
    'UID:' + session.id + '-' + stamp(session.start) + '@playlearn.local', 'DTSTAMP:' + stamp(Date.now()),
    'DTSTART:' + stamp(session.start), 'DTEND:' + stamp(session.end), 'SUMMARY:' + ice(tr(session.title)),
    'DESCRIPTION:' + ice(tr(session.abstract) + '\n' + tr(session.speaker)), 'LOCATION:' + ice(tr(session.place)),
    'END:VEVENT', 'END:VCALENDAR'];
  return lines.join('\r\n') + '\r\n';
}

function downloadCalendar(session) {
  const link = document.createElement('a');
  const url = URL.createObjectURL(new Blob([calendarText(session)], {type: 'text/calendar;charset=utf-8'}));
  link.href = url;
  link.download = 'games-in-education-' + session.id + '.ics';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function bind() {
  bindArcade();
  $$('[data-speaker]').forEach(input => {
    input.onchange = () => { if (input.checked) speaker = Number(input.dataset.speaker); };
  });
  $('#timezone').onchange = event => { zone = event.target.value; renderMap(); };
  $('#toggle-map').onclick = event => {
    mapList = !mapList;
    event.currentTarget.textContent = tr(mapList ? '地图视图' : '列表视图');
    event.currentTarget.setAttribute('aria-pressed', mapList);
    renderMap();
  };
  $$('a.object[href^="#info-copy-"]').forEach(link => {
    link.onclick = event => {
      const copy = document.getElementById(link.hash.slice(1));
      const detail = copy.closest('details');
      $$('.practical-list details').forEach(item => { item.open = item === detail; });
      event.preventDefault();
      $('summary', detail).focus({preventScroll: true});
      detail.scrollIntoView({block: 'center'});
    };
  });
  $$('[data-speaker-session]').forEach(link => {
    link.onclick = event => {
      const session = data.sessions.find(item => item.id === link.dataset.speakerSession);
      day = session.day;
      sessionId = session.id;
      renderMap();
      event.preventDefault();
      travel('session-detail');
    };
  });
}

function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('.progress').style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  let current = chapters[0][0];
  chapters.forEach(([id]) => {
    const section = $('#' + id);
    if (section && !section.hidden && section.getBoundingClientRect().top < innerHeight * .5) current = id;
  });
  $$('.rail a').forEach(link => {
    if (link.hash === '#' + current) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  });
}

function setLanguage(next) {
  const sections = '#event-content > section, #event-details > section';
  const currentSection = $('#event-content').children.length ? $$(sections).find(section =>
    section.getBoundingClientRect().bottom > $('.bar').getBoundingClientRect().bottom) : null;
  const sectionTop = currentSection?.getBoundingClientRect().top;
  const openDetails = $$('.practical-list details').map(item => item.open);
  const biographyOpen = $(`[data-speaker-panel="${speaker}"] details`)?.open;
  locale = next;
  $$('[data-copy]').forEach(node => { node.textContent = tr(node.dataset.copy); });
  $$('[data-aria-copy]').forEach(node => node.setAttribute('aria-label', tr(node.dataset.ariaCopy)));
  render();
  $$('.practical-list details').forEach((item, index) => {
    if (index < openDetails.length) item.open = openDetails[index];
  });
  if (biographyOpen) $(`[data-speaker-panel="${speaker}"] details`).open = true;
  if (currentSection) {
    requestAnimationFrame(() => {
      const updatedSection = document.getElementById(currentSection.id);
      if (!updatedSection) return;
      const newTop = updatedSection.getBoundingClientRect().top;
      window.scrollBy({top: newTop - sectionTop, behavior: 'instant'});
    });
  }
}

function start() {
  const selectLinkedSpeaker = () => {
    const index = data.speakers.findIndex(profile => location.hash === '#speaker-' + profile.session);
    if (index >= 0) speaker = index;
  };
  selectLinkedSpeaker();
  addEventListener('hashchange', () => {
    if (!location.hash.startsWith('#speaker-')) return;
    selectLinkedSpeaker();
    renderSpeaker();
    const details = $(`[data-speaker-panel="${speaker}"] details`);
    if (details) details.open = true;
  });
  portraitProgramme = matchMedia('(max-width: 700px), (orientation: portrait) and (max-width: 1024px)');
  portraitProgramme.addEventListener('change', () => { if ($('#quest-map')) renderMap(); });
  let scrollFrame = 0;
  addEventListener('scroll', () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => { scrollFrame = 0; onScroll(); });
  }, {passive: true});
  const header = $('.bar');
  const updateScrollPadding = () => {
    document.documentElement.style.setProperty('--header-scroll-offset', (header.offsetHeight + 14) + 'px');
  };
  if ('ResizeObserver' in window) new ResizeObserver(updateScrollPadding).observe(header);
  else addEventListener('resize', updateScrollPadding);
  updateScrollPadding();
  setLanguage(locale);
  document.documentElement.setAttribute('data-app-ready', '');
  bindLanguageLinks(setLanguage);
  const entry = document.getElementById(location.hash.slice(1));
  if (entry) requestAnimationFrame(() => entry.scrollIntoView({behavior: 'instant'}));
}

return {eventMarkup, detailsMarkup, start};
}

if (typeof document !== 'undefined') {
  eventSite(
    JSON.parse(document.getElementById('site-data').textContent),
    JSON.parse(document.getElementById('site-assets').textContent),
    document.documentElement.lang === 'zh-CN' ? 'zh' : 'en'
  ).start();
} else module.exports = eventSite;

