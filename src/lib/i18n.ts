import { Converter } from 'opencc-js/cn2t'

export type Language = 'zh' | 'zh-Hant' | 'en'
const traditional = Converter({ from: 'cn', to: 'tw' })
let currentLanguage: Language = 'zh'
export function setLanguage(language: Language) { currentLanguage = language }
export function getLanguage() { return currentLanguage }

const english: Record<string, string> = {
  '静响榜首页': 'HUSH INDEX home', '静响榜': 'HUSH INDEX',
  '作品目录': 'Collection', '排行榜': 'Charts', '创作者': 'Creators', '收藏': 'Saved', '关于': 'About',
  '目前数据中找不到这位创作者，收藏记录仍已保留。': 'This creator is no longer in the current index. Your saved entry is preserved.',
  '目前数据中找不到这支视频，收藏记录仍已保留。': 'This video is no longer in the current index. Your saved entry is preserved.',
  '删除记录': 'Remove entry', '跳转到内容': 'Skip to content', '主导航': 'Main navigation',
  '双平台 ASMR 作品索引': 'ASMR across two platforms', '正在读取内容索引…': 'Loading the collection…',
  '暂时无法读取内容': 'The collection is unavailable', '请检查网络连接，然后重新尝试。已有收藏仍保存在本机。': 'Check your connection and try again. Your saved items remain on this device.',
  '重新加载': 'Try again', 'ASMR 视频索引': 'ASMR video index',
  '收录 YouTube 与哔哩哔哩的助眠作品。挑选声音，直接前往原平台。': 'Explore sleep-focused videos from YouTube and Bilibili, then listen on the original platform.',
  '支作品': 'videos', '位创作者': 'creators', '搜索视频或创作者': 'Search videos or creators', '清空搜索': 'Clear search',
  '平台筛选': 'Platform filter', '全部平台': 'All platforms', '哔哩哔哩': 'Bilibili',
  '全部类型': 'All sounds', '耳语': 'Whispering', '环境音': 'Ambient sounds', '角色扮演': 'Roleplay',
  '口腔音': 'Mouth sounds', '敲击': 'Tapping', '刷麦': 'Mic brushing', '掏耳': 'Ear cleaning',
  '无人声': 'No talking', '综合触发': 'Mixed triggers', '综合触发音': 'Mixed triggers',
  '时长': 'Duration', '发布时间': 'Published', '只看小姐姐': 'Female creators only',
  '硬是睡不着': "Can't Sleep",
  '进入前请留意': 'Before you enter',
  '本站索引的部分 ASMR 视频及封面可能包含成人向穿搭、裸露腿部或较刺激的内容。点击进入代表你已知悉；视频仍在原平台播放。': 'Some indexed ASMR videos and thumbnails may show revealing adult outfits, bare legs, or more intense content. By entering, you acknowledge this. Videos play on their original platforms.',
  '如不想浏览此类内容，请不要进入本站。': 'If you prefer not to see this content, please do not enter the site.',
  '我已知悉，进入网站': 'I understand, enter site',
  '硬是睡不着依据公开封面识别裸露腿部或较大胆穿搭，与助眠效果、创作者性别无关。自动识别可能有误；本站不会因成人向或刺激程度直接剔除合格作品。': 'Can’t Sleep groups public thumbnails showing bare legs or revealing outfits. It does not judge sleep effects or creator gender. Automated cover checks can be wrong; eligible adult or intense ASMR is not excluded for that reason alone.',
  '仅显示已根据频道自述或人工核实确认的女性创作者；不根据封面或是否露脸判断，未确认的频道暂不显示。': 'Shows creators confirmed through their channel description or manual review. Thumbnails and face visibility are not used; unverified channels are hidden.',
  '更多筛选': 'More filters', '排序': 'Sort', '随机发现': 'Surprise me',
  '显示模式': 'Display mode', '网格显示': 'Grid view', '列表显示': 'List view',
  '随机发现 / 当前筛选': 'A pick from your filters', '前往原视频': 'Open original video', '关闭随机发现': 'Close discovery',
  '新近发布': 'New arrivals', '按原平台发布时间整理': 'Sorted by original publish date',
  '本周热门': 'Weekly chart', 'B站近 7 天发布 · 按公开播放量排列': 'Bilibili videos published in the last 7 days · sorted by public views',
  '更多榜单': 'More charts', '创作者目录': 'Creator directory',
  '从已收录作品认识创作者': 'Get to know creators through their work', '浏览全部': 'Browse all',
  '当前筛选条件已应用': 'Filters applied', '按发布时间浏览其余作品': 'More videos by publish date',
  '· 数据更新于': '· Index updated', '清除筛选': 'Clear filters', '显示更多': 'Show more', '支': 'videos',
  '没有匹配的作品': 'No matching videos', '试试其他关键词，或清除部分筛选条件。': 'Try another search or remove some filters.',
  '助眠内容榜单': 'ASMR charts', '用已有公开数据梳理值得听的作品。': 'Discover videos through public platform data.',
  '选择榜单': 'Choose a chart', '支入榜': 'videos ranked', '查看榜单口径': 'How charts work',
  '部分作品暂无完整七日快照，沿用既有算法的中性增速值；不展示虚构的排名变动。': 'Some videos lack a full seven-day snapshot. The existing formula uses a neutral growth value; rank movement is not shown.',
  '暂无符合条件的作品': 'No videos in this chart', '等待真实数据与快照更新后，榜单会自动显示。': 'This chart will appear when eligible data is available.',
  '找到熟悉的声音，再从代表作品开始。': 'Find a familiar voice and start with a featured work.',
  '位已收录': 'creators indexed', '搜索创作者': 'Search creators', '平台': 'Platform', '类型': 'Sound',
  '按公开粉丝或订阅数排序': 'Sorted by public followers or subscribers',
  '没有匹配的创作者': 'No matching creators', '请尝试其他名字或筛选条件。': 'Try another name or filter.',
  '留给下次的声音': 'Your listening shelf', '收藏与访问记录只保存在这台设备的浏览器中。': 'Saved items and recent opens stay in this browser.',
  '收藏分类': 'Saved categories', '视频': 'Videos', '最近访问': 'Recently opened',
  '还没有收藏视频': 'No saved videos yet', '在发现或榜单页点击书签图标，就能把视频留在这里。': 'Use the bookmark on a video to keep it here.',
  '去发现作品': 'Browse videos', '还没有收藏创作者': 'No saved creators yet',
  '在创作者目录点击书签图标，即可快速找到他们。': 'Bookmark a creator to find them here.',
  '浏览创作者': 'Browse creators', '记录我打开的原视频': 'Remember videos I open',
  '清空访问记录': 'Clear recent opens', '· 最近打开': '· Opened', '当前资源库中未找到': 'Not found in the current index',
  '删除访问记录': 'Remove recent open', '还没有访问记录': 'No recent opens',
  '你主动打开原平台视频后，这里会记录最近打开的链接。': 'Videos you open on their original platform will appear here.',
  '本地数据备份': 'Local backup', '导出 JSON 可在其他设备恢复收藏。清除浏览器数据可能导致本机收藏丢失。': 'Export a JSON backup to restore your shelf elsewhere. Clearing browser data may remove local saves.',
  '导出备份': 'Export backup', '导入备份': 'Import backup',
  '关于静响榜': 'About HUSH INDEX', '一个把你带往原平台的 ASMR 内容索引。': 'An ASMR index that takes you to the original platform.',
  '内容怎样入选': 'How videos are selected',
  '聚合 YouTube 与哔哩哔哩的公开资料，经自动清洗规则过滤非助眠内容与三分钟以下的视频。只看小姐姐依据频道自述或人工核实的创作者身份，不使用封面判断；尚未核实的频道暂不显示。': 'We index public YouTube and Bilibili metadata. Automated rules remove unrelated videos and videos shorter than three minutes. The female creator filter uses channel self descriptions or manual verification, never thumbnails. Unverified channels are not shown.',
  '榜单怎么算': 'How the charts work',
  'B站热榜：0.35 播放 + 0.25 点赞率 + 0.20 收藏率 + 0.20 七日增速，乘以发布时间衰减。上升榜仅收录近 30 天作品：0.70 增速 + 0.15 点赞率 + 0.15 收藏率。长尾榜仅收录超过 30 天作品：0.45 收藏率 + 0.30 点赞率 + 0.25 播放。各分项按候选集归一化；缺少七日快照时增速取 0.5。': 'Bilibili Hot: (0.35 views + 0.25 like rate + 0.20 favorite rate + 0.20 seven-day growth) × publication decay. Rising includes videos published within 30 days: 0.70 growth + 0.15 like rate + 0.15 favorite rate. Long Tail includes older videos: 0.45 favorite rate + 0.30 like rate + 0.25 views. Components are normalized within the candidate set. Missing seven-day snapshots use neutral growth value 0.5.',
  'YouTube 热门与 B站热门按公开播放量排序。': 'YouTube Popular and Bilibili Popular are sorted by public view count.',
  '数据与隐私': 'Data and privacy',
  '本站不提供播放、账号或评论。收藏、筛选偏好及最近访问记录存在浏览器本地，可导入导出。数据更新时间是整份索引的更新时刻，不代表每支视频的收录时间。': 'There is no in-site player, account or comments. Saves, filters and recent opens stay in your browser and can be imported or exported. The update date belongs to the index, not individual videos.',
  '来源与归属': 'Sources and ownership',
  '视频、封面和创作者信息归原平台及权利人所有。静响榜与 YouTube、哔哩哔哩均无官方关联；平台数据可能有延迟或受访问限制。': 'Videos, thumbnails and creator information belong to their owners and platforms. HUSH INDEX is not affiliated with YouTube or Bilibili. Platform data may be delayed or access-limited.',
  '查看 GitHub 项目': 'View on GitHub', '安静地发现，然后回到原平台聆听。': 'Discover quietly. Listen on the original platform.',
  '/　哔哩哔哩': '/ Bilibili', '方法与说明': 'Method and information', '与两平台官方无关': 'Independent of both platforms',
  '返回顶部': 'Back to top', '移动端主导航': 'Mobile navigation', '关闭筛选': 'Close filters', '查看': 'View', '关闭提示': 'Dismiss notice',
  '暂无封面': 'No thumbnail', '播放': 'views', '· 已收录': '·', '代表作品': 'Featured work', '前往原平台主页': 'Open original channel',
  '全部时长': 'Any duration', '15 分钟以内': 'Under 15 min', '15–60 分钟': '15–60 min', '60 分钟以上': 'Over 60 min',
  '不限时间': 'Any time', '近 7 天': 'Last 7 days', '近 30 天': 'Last 30 days', '近 1 年': 'Last year',
  '最新发布': 'Newest published', '播放最多': 'Most views', '点赞最多': 'Most likes', '时长最长': 'Longest', '最近有快照': 'Latest snapshot',
  'B站今日热榜': 'Bilibili Hot', '本周上升': 'Rising', '长尾常听': 'Long Tail', 'YouTube 热门': 'YouTube Popular', 'B站热门': 'Bilibili Popular',
  '播放、互动、增速与发布时间': 'Views, engagement, growth and publication date',
  '近 30 天作品，侧重七日增速': 'Last 30 days, weighted toward seven-day growth',
  '发布超过 30 天，侧重收藏率': 'Older than 30 days, weighted toward favorite rate',
  '按公开播放量排列': 'Sorted by public views',
  '综合助眠': 'Mixed sleep sounds',
  '粉丝': 'followers', '订阅': 'subscribers', '已收录': 'indexed', '小姐姐频道': 'Female creator',
  '暂无数据': 'No data', '暂未更新': 'Not updated',
  '· 暂未更新': '· Not updated',
  '隐私说明': 'Privacy',
  '加入收藏': 'Save', '取消收藏': 'Remove from saved', '打开': 'Open',
  '前往原平台观看': 'Open on original platform', '原视频链接不可用': 'Original video link unavailable',
  '前往': 'Open', '的原平台主页': 'original channel',
  '助眠内容': 'Sleep-focused sounds',
  '浏览器未开放本地存储，收藏仅在当前页面有效。': 'Local storage is unavailable. Saves will last only for this visit.',
  '备份已导入，收藏与现有内容合并。': 'Backup imported. Saved items were merged.',
  '导入失败。': 'Import failed.', '备份文件超过 1 MB。': 'Backup file exceeds 1 MB.',
  '无法读取 JSON 文件。': 'Could not read the JSON file.', '这不是可识别的静响榜备份。': 'This is not a recognized HUSH INDEX backup.',
}

export function t(value: string): string {
  if (currentLanguage === 'zh-Hant') return traditional(value)
  if (currentLanguage === 'zh') return value
  const trimmed = value.trim()
  const translated = trimmed === '浏览该创作者的作品' ? 'Browse this creator’s videos' : english[trimmed]
  if (!translated) return value
  return value.replace(trimmed, translated)
}

export function hasTranslation(value: string) { return !!english[value.trim()] }
