// 篇名、文件和顺序由 README 交付成图表生成。可调整 cover、panels 和 video 后重新打包。
// cover 为封面方形的 [左边距, 上边距, 边长] 百分比。panels 按左上、右上、左下、右下排列。
const stories = [
  {
    "title": "现在是明天了吗？",
    "file": "01-tomorrow-zoo.png",
    "video": "01-tomorrow-zoo.mp4",
    "cover": [
      70,
      10,
      29
    ],
    "panels": [
      "爸爸给顶顶掖好被子，轻声说「早点睡，明天带你去动物园。」",
      "顶顶惊喜地坐起来，问「真的吗！」",
      "两秒钟后……顶顶躺在枕头上，用力闭紧双眼。",
      "顶顶突然坐起来，认真地问爸爸「现在是明天了吗？」"
    ]
  },
  {
    "title": "有点躺下了",
    "file": "02-lying-down.png",
    "cover": [
      15,
      4,
      30
    ],
    "panels": [
      "顶顶脚下一滑，张开双手向后倒去。",
      "爸爸伸手去扶坐在地毯上的顶顶，问「摔跤啦？」",
      "顶顶仰起脸看着爸爸，说「我没有摔跤，」",
      "她把双手枕在脑后，舒舒服服地躺平，接着说「我只是有点躺下了。」"
    ]
  },
  {
    "title": "嘴巴还有力气",
    "file": "03-no-strength-caption-handdrawn.png",
    "cover": [
      24,
      11,
      25
    ],
    "panels": [
      "旁白「要喂饭」。顶顶把饭碗推向爸爸。",
      "爸爸拿起勺子，问她「吃不动啦？」",
      "顶顶抬起脸，认真地说「我的嘴巴还有力气，」",
      "「我的手没有力气了。」两只手软软垂下，嘴巴张得老大，等着爸爸喂饭。"
    ]
  },
  {
    "title": "我来拿着",
    "file": "04-sharing-caption-handdrawn.png",
    "cover": [
      69,
      69,
      30
    ],
    "panels": [
      "刚才还说手没力气……顶顶盯着爸爸手里的牛角面包。",
      "顶顶抬头看着爸爸，说「我们要分享，」",
      "顶顶把两只手举得高高的，说「我有力气，」",
      "「我来拿着。」顶顶双手捧住大半个面包，爸爸手里只剩下一个小尖。"
    ]
  },
  {
    "title": "我来陪着你一会",
    "file": "05-keep-you-company.png",
    "cover": [
      56,
      54,
      39
    ],
    "panels": [
      "清晨，爸爸还在睡。顶顶隔着空枕头探出头，轻声说「爸爸，妈妈已经起床了，」",
      "顶顶凑近爸爸，一只小手拢在嘴边，说「你一个人睡觉，」",
      "她用两只小手掀起星星被的一角，轻声说「我来陪着你一会。」",
      "顶顶枕在刚才空着的枕头上，闭上眼睛。爸爸也没睁眼，嘴角轻轻弯了起来。"
    ]
  },
  {
    "title": "洗到哪里去了呀？",
    "file": "06-where-did-you-go.png",
    "cover": [
      51,
      14,
      28
    ],
    "panels": [
      "夕阳照进厨房，妈妈正用黄色海绵洗一只蓝底白点的小碗，碗沿上堆满了泡泡。",
      "天色暗了，水龙头关了，小碗倒扣在沥水架上。顶顶扒着台面，探头找妈妈。",
      "顶顶把手机贴在耳边，仰着小脸。她问「妈妈，你洗碗洗着洗着洗到哪里去了呀？」",
      "火锅店里，爸爸用筷子夹起一片肉，笑眯眯地看着接电话的妈妈。两人面前的鸳鸯锅正冒着热气。妈妈笑着答「洗到和爸爸吃火锅去啦」"
    ]
  },
  {
    "title": "阿贝贝熬不住了",
    "file": "07-abebe.png",
    "cover": [
      5,
      13,
      36
    ],
    "panels": [
      "顶顶扮小医生，戴着蓝色听诊器，把听头按在毛绒小青蛙阿贝贝的肚子上。顶顶说「他吃坏肚子了，肚子痛，要拉肚子。」",
      "顶顶抱着阿贝贝，抬头看着弯下腰来的妈妈。妈妈问「他为什么肚子痛呀，吃了什么不该吃的呀？」",
      "顶顶搂着阿贝贝，竖起一根小手指。她一本正经地说「他喝了很多冰牛奶，还是过期的冰牛奶，所以肚子痛。」",
      "顶顶把阿贝贝放在自己的小马桶上。阿贝贝端端正正地坐着，脸上还挂着微笑。顶顶在画外喊「妈妈，妈妈，小青蛙阿贝贝熬不住了，他放了很多屁，他要去小马桶上拉臭臭！」"
    ]
  },
  {
    "title": "饼干哭了",
    "file": "08-crying-cracker.png",
    "cover": [
      9,
      1,
      31
    ],
    "panels": [
      "外婆骑着小电动车，顶顶坐在她身前，双手拿着一片圆圆的薄脆饼。前轮压过凸起的砖缝，车子颠了一下。",
      "顶顶低头看着手心，薄脆饼已经碎成了好几块。顶顶说「阿布，饼干哭了。」",
      "外婆低头看着顶顶，顶顶也仰起脸来看她。外婆问「怎么哭了呀？」",
      "顶顶把手里的碎饼干捧高了一点，仰着脸，认真地跟外婆解释。顶顶说「太颠了，把饼干的骨头都颠破了，所以它哭啦！」"
    ]
  },
  {
    "title": "耳朵睡觉了吗？",
    "file": "09-sleepy-ears.png",
    "cover": [
      1,
      51,
      48
    ],
    "panels": [
      "饭桌上，顶顶举着一勺米饭，抬头看着身旁的妈妈。顶顶说「妈妈，你听错了。」",
      "妈妈低下头，笑着看向顶顶。妈妈问「妈妈哪里听错了？」",
      "顶顶歪着脑袋凑过去，仔细打量妈妈眼镜腿下的那只耳朵。",
      "勺子搁在碗里。顶顶伸出小食指，朝妈妈的耳朵指了指。顶顶问「妈妈，你的耳朵睡觉了吗？」"
    ]
  },
  {
    "title": "五个弟弟，一个妹妹",
    "file": "10-five-brothers.png",
    "cover": [
      56.5,
      11.85,
      37.6
    ],
    "panels": [
      "饭桌上，妈妈停下筷子，笑着看向顶顶。顶顶握着小勺抬起头。妈妈问「顶顶，你想不想妈妈给你生弟弟妹妹？」",
      "顶顶笑得眼睛弯弯，一只手张开五指，另一只手竖起一根食指。顶顶说「好的呀，我要五个弟弟，一个妹妹。」",
      "妈妈笑着扬起眉毛，往顶顶跟前凑了凑。妈妈问「为什么这么多弟弟妹妹呀？」",
      "顶顶张开两条小胳膊，仰起脸认真地比划。妈妈低头摸了摸自己的肚子。顶顶说「因为妈妈你的肚子那么大。」"
    ]
  },
  {
    "title": "20 个星星",
    "file": "11-twenty-stars.png",
    "cover": [
      58,
      60,
      39.2
    ],
    "panels": [
      "爸爸蹲在顶顶面前，手里拿着一个空衣架。顶顶仰起脸看他，身后的粉色兔子奖励板上排满了小星星。爸爸说「顶顶，爸爸没裤子穿了。」",
      "顶顶笑得眼睛弯弯，两条小胳膊张得大大的。顶顶说「我长大后给你买好多裤子。」",
      "爸爸笑着指向奖励板。顶顶转过身，伸手去摘一颗星星。爸爸问「你愿意用20个星星给爸爸买一条裤子吗？」",
      "爸爸手里已经有了满满一捧星星。顶顶捏着一颗往爸爸掌心里放，抬眼看他。顶顶说「嗯，我愿意。」"
    ]
  }
];
// 在线资源由打包脚本生成。离线打开时仅使用本地文件。
const onlineMedia = {
  "01-tomorrow-zoo.png": {
    "src": "https://geo-oss.yofoon.com/sige/01-tomorrow-zoo.2876d2c78c32e2ee.webp",
    "thumb": "https://geo-oss.yofoon.com/sige/01-tomorrow-zoo-cover.568f46cddf41e0f7.webp",
    "original": "https://geo-oss.yofoon.com/sige/01-tomorrow-zoo.6c9ff954cc4ac0fb.png"
  },
  "01-tomorrow-zoo.mp4": {
    "src": "https://geo-oss.yofoon.com/sige/01-tomorrow-zoo.ad03216a7a133f62.mp4"
  },
  "02-lying-down.png": {
    "src": "https://geo-oss.yofoon.com/sige/02-lying-down.591802acfff6faa4.webp",
    "thumb": "https://geo-oss.yofoon.com/sige/02-lying-down-cover.11e29ebfdf08555d.webp",
    "original": "https://geo-oss.yofoon.com/sige/02-lying-down.5eeba05db8491618.png"
  },
  "03-no-strength-caption-handdrawn.png": {
    "src": "https://geo-oss.yofoon.com/sige/03-no-strength-caption-handdrawn.dd7e75466a555937.webp",
    "thumb": "https://geo-oss.yofoon.com/sige/03-no-strength-caption-handdrawn-cover.be6ecf5e75b7a100.webp",
    "original": "https://geo-oss.yofoon.com/sige/03-no-strength-caption-handdrawn.c0a5b06777c410a7.png"
  },
  "04-sharing-caption-handdrawn.png": {
    "src": "https://geo-oss.yofoon.com/sige/04-sharing-caption-handdrawn.c8766c3ad5384ba4.webp",
    "thumb": "https://geo-oss.yofoon.com/sige/04-sharing-caption-handdrawn-cover.e1f97a773ddebfdf.webp",
    "original": "https://geo-oss.yofoon.com/sige/04-sharing-caption-handdrawn.489d2a4b13711b0b.png"
  },
  "05-keep-you-company.png": {
    "src": "https://geo-oss.yofoon.com/sige/05-keep-you-company.3cc763546dba945c.webp",
    "thumb": "https://geo-oss.yofoon.com/sige/05-keep-you-company-cover.6aebe882cae4244f.webp",
    "original": "https://geo-oss.yofoon.com/sige/05-keep-you-company.46f0dd041c856c23.png"
  },
  "06-where-did-you-go.png": {
    "src": "https://geo-oss.yofoon.com/sige/06-where-did-you-go.8ee9c3ed09d714ad.webp",
    "thumb": "https://geo-oss.yofoon.com/sige/06-where-did-you-go-cover.4594e6f02185f65a.webp",
    "original": "https://geo-oss.yofoon.com/sige/06-where-did-you-go.3338aac7f6f5b2b2.png"
  },
  "07-abebe.png": {
    "src": "https://geo-oss.yofoon.com/sige/07-abebe.f12fb43bd4936c53.webp",
    "thumb": "https://geo-oss.yofoon.com/sige/07-abebe-cover.f0c5be94306ac429.webp",
    "original": "https://geo-oss.yofoon.com/sige/07-abebe.eb1455d7c03e0aae.png"
  },
  "08-crying-cracker.png": {
    "src": "https://geo-oss.yofoon.com/sige/08-crying-cracker.3d481731fc73d8dd.webp",
    "thumb": "https://geo-oss.yofoon.com/sige/08-crying-cracker-cover.bcc2ba7c41aa1991.webp",
    "original": "https://geo-oss.yofoon.com/sige/08-crying-cracker.ea81e20cf5b714d5.png"
  },
  "09-sleepy-ears.png": {
    "src": "https://geo-oss.yofoon.com/sige/09-sleepy-ears.04c2fd4276be2dad.webp",
    "thumb": "https://geo-oss.yofoon.com/sige/09-sleepy-ears-cover.e927aeb3fd623623.webp",
    "original": "https://geo-oss.yofoon.com/sige/09-sleepy-ears.dc321061ed2342df.png"
  },
  "10-five-brothers.png": {
    "src": "https://geo-oss.yofoon.com/sige/10-five-brothers.4f6073dacfeef4b2.webp",
    "thumb": "https://geo-oss.yofoon.com/sige/10-five-brothers-cover.a03b0e46ec2b0d13.webp",
    "original": "https://geo-oss.yofoon.com/sige/10-five-brothers.59e44aedee68ea9b.png"
  },
  "11-twenty-stars.png": {
    "src": "https://geo-oss.yofoon.com/sige/11-twenty-stars.f3dde3a44b2b331d.webp",
    "thumb": "https://geo-oss.yofoon.com/sige/11-twenty-stars-cover.e254cb98ef602bae.webp",
    "original": "https://geo-oss.yofoon.com/sige/11-twenty-stars.5303b0502db05f39.png"
  },
  "sleeping-cats.png": {
    "src": "https://geo-oss.yofoon.com/sige/sleeping-cats-still.ca777416d3f16aac.webp"
  },
  "sleeping-cats.gif": {
    "src": "https://geo-oss.yofoon.com/sige/sleeping-cats-motion.e256c79efa29fa9f.webp"
  }
};
if (typeof module !== "undefined") module.exports = stories;
