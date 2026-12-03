import * as React from 'react';
import { Badge, Body1, Caption1, Card, CardHeader, Link, Table, TableBody, TableCell, TableHeader, TableHeaderCell, TableRow, Text, Title2, makeStyles, tokens } from '@fluentui/react-components';

type Forum = { name: string; url: string; vehicles: string; fitment: string; sizes: string; style: string; priority: string };
const groups: { title: string; rows: Forum[] }[] = [
  { title: '美国论坛 · 德系车', rows: [
    {name:'Bimmerpost',url:'https://www.bimmerpost.com/',vehicles:'宝马 F30/F8x M3·M4/G20/G80·G82',fitment:'F30/F8x：5x120 / 72.6；G系：5x112 / 66.6',sizes:'18–20″',style:'多辐、深凹面、网状',priority:'高'},
    {name:'Bimmerfest',url:'https://www.bimmerfest.com/',vehicles:'宝马全系综合',fitment:'5x120 / 72.6；新款部分车型 5x112 / 66.6',sizes:'18–20″',style:'多辐、网状',priority:'中'},
    {name:'Audizine',url:'https://www.audizine.com/',vehicles:'奥迪 A3/S3/RS3、A4/S4、RS5',fitment:'5x112 / 57.1',sizes:'18–20″',style:'多辐、轻量化、网状',priority:'高'},
    {name:'VWVortex',url:'https://www.vwvortex.com/',vehicles:'高尔夫 GTI/R、Jetta，兼有奥迪',fitment:'5x112 / 57.1',sizes:'18–19″',style:'轻量多辐、复古网状',priority:'中'},
    {name:'MBWorld',url:'https://mbworld.org/',vehicles:'奔驰 C63/E63 AMG、C/E 级',fitment:'5x112 / 66.6',sizes:'19–21″',style:'深凹面、多辐、两片式',priority:'高'},
    {name:'BenzWorld',url:'https://www.benzworld.org/',vehicles:'奔驰综合',fitment:'5x112 / 66.6',sizes:'18–20″',style:'多辐、运动风',priority:'中'},
    {name:'Rennlist',url:'https://rennlist.com/',vehicles:'保时捷 911（991/992）、718',fitment:'718：5x130 / 71.6；GT3 部分车型中心锁',sizes:'19–21″',style:'中心锁、轻量化单片、复古风',priority:'高'},
    {name:'Pelican Parts',url:'https://forums.pelicanparts.com/',vehicles:'保时捷 911、Cayman/Boxster',fitment:'5x130',sizes:'18–20″',style:'复古、经典造型',priority:'中'},
    {name:'6SpeedOnline',url:'https://www.6speedonline.com/',vehicles:'保时捷及各类高性能车',fitment:'因车型而异',sizes:'19–21″',style:'高端定制、中心锁',priority:'中'}
  ]},
  { title: '美国论坛 · 美系肌肉车与跑车', rows: [
    {name:'Mustang6G',url:'https://www.mustang6g.com/',vehicles:'福特野马 S550',fitment:'5x114.3 / 70.5',sizes:'19–20″，前后异径',style:'深凹面、赛道风、拉力风',priority:'高'},
    {name:'SVTPerformance',url:'https://www.svtperformance.com/',vehicles:'野马 GT500、SVT 车型',fitment:'5x114.3',sizes:'19–20″',style:'赛道风、深凹面',priority:'中'},
    {name:'Camaro5 / Camaro6',url:'https://www.camaro5.com/',vehicles:'科迈罗 5/6 代',fitment:'5x120 / 67.1',sizes:'19–20″',style:'深凹面、复古肌肉',priority:'中'},
    {name:'CorvetteForum',url:'https://www.corvetteforum.com/',vehicles:'克尔维特 C7、C8',fitment:'C7：5x120.65；C8：5x120',sizes:'前 19″ / 后 20″以上，前后异径',style:'多辐、轻量化、赛道风',priority:'高'},
    {name:'SRTForums',url:'https://www.srtforums.com/',vehicles:'道奇 Challenger/Charger Hellcat',fitment:'5x115 / 71.5',sizes:'20–22″',style:'深凹面、复古肌肉',priority:'中'},
    {name:'LXForums',url:'https://www.lxforums.com/',vehicles:'道奇 Charger/Challenger、300',fitment:'5x115',sizes:'20–22″',style:'大尺寸、深凹面',priority:'低'}
  ]},
  { title: '美国论坛 · 日系与其他', rows: [
    {name:'NASIOC',url:'https://forums.nasioc.com/',vehicles:'斯巴鲁 WRX/STI',fitment:'2015 年后：5x114.3 / 56.1；早期 WRX：5x100',sizes:'17–19″',style:'拉力风、轻量多辐、金色',priority:'高'},
    {name:'GTRLife',url:'https://www.gtrlife.com/',vehicles:'日产 GT-R R35',fitment:'5x114.3 / 66.1',sizes:'20″',style:'超轻锻造、网状、赛道风',priority:'高'},
    {name:'FT86Club',url:'https://www.ft86club.com/',vehicles:'丰田 GR86、斯巴鲁 BRZ',fitment:'5x100 / 56.1',sizes:'17–18″',style:'轻量化、复古网状、stance',priority:'中'},
    {name:'Honda-Tech',url:'https://honda-tech.com/',vehicles:'本田 Civic、S2000 等',fitment:'因车型而异',sizes:'15–18″',style:'轻量化、复古',priority:'低'},
    {name:'CivicX',url:'https://www.civicx.com/',vehicles:'本田 Civic X / Type R',fitment:'Type R：5x120 / 64.1；其他 Civic X：5x114.3',sizes:'18–20″',style:'轻量多辐、赛道风',priority:'中'},
    {name:'Acurazine',url:'https://acurazine.com/',vehicles:'讴歌 TLX Type S、NSX',fitment:'TLX：5x114.3',sizes:'18–20″',style:'运动风',priority:'低'},
    {name:'S2KI',url:'https://www.s2ki.com/',vehicles:'本田 S2000',fitment:'5x114.3 / 64.1',sizes:'17–18″',style:'复古网状、轻量化',priority:'中'},
    {name:'ClubLexus',url:'https://www.clublexus.com/',vehicles:'雷克萨斯 IS/RC/RC F/LC',fitment:'IS：5x114.3；RC F：5x120',sizes:'18–20″',style:'运动、深凹面',priority:'中'},
    {name:'EvolutionM',url:'https://www.evolutionm.net/',vehicles:'三菱 Lancer Evo',fitment:'5x114.3 / 67.1',sizes:'17–18″',style:'拉力风、轻量化',priority:'低'},
    {name:'Miata.net',url:'https://forum.miata.net/',vehicles:'马自达 MX-5',fitment:'ND：4x100 / 54.1',sizes:'15–17″',style:'复古、轻量化',priority:'低'},
    {name:'My350z / MyG37',url:'https://my350z.com/',vehicles:'日产 350Z/370Z、英菲尼迪 G37',fitment:'5x114.3 / 66.1',sizes:'18–19″',style:'多辐、深凹面',priority:'低'}
  ]},
  { title: '美国论坛 · 电动车、越野与皮卡', rows: [
    {name:'Tesla Motors Club',url:'https://teslamotorsclub.com/',vehicles:'特斯拉 Model 3/Y/S/X',fitment:'Model 3/Y：5x114.3 / 64.1；Model S：5x120',sizes:'19–21″',style:'轻量化、空气动力学造型',priority:'高'},
    {name:'JL Wrangler Forums',url:'https://www.jlwranglerforums.com/',vehicles:'Jeep Wrangler JL',fitment:'5x127 / 71.5',sizes:'17–20″',style:'越野风、深凹面',priority:'中'},
    {name:'JK-Forum',url:'https://www.jk-forum.com/',vehicles:'Jeep Wrangler JK',fitment:'5x127',sizes:'17–20″',style:'越野风',priority:'低'},
    {name:'F150Forum',url:'https://www.f150forum.com/',vehicles:'福特 F-150',fitment:'2015 年后：6x135 / 87.1',sizes:'20–24″',style:'大尺寸、深凹面、越野',priority:'中'}
  ]},
  { title: '英国与欧洲论坛', rows: [
    {name:'PistonHeads',url:'https://www.pistonheads.com/',vehicles:'全品牌性能车',fitment:'因车型而异',sizes:'依车型而定',style:'高端定制、运动风',priority:'高'},
    {name:'ScoobyNet',url:'https://www.scoobynet.com/',vehicles:'斯巴鲁及性能车',fitment:'5x114.3 / 5x100',sizes:'依车型而定',style:'拉力风',priority:'中'},
    {name:'Audi-Sport.net',url:'https://www.audi-sport.net/',vehicles:'奥迪 RS/S 系列',fitment:'5x112',sizes:'依车型而定',style:'多辐、网状',priority:'高'},
    {name:'Ford Owners Club',url:'https://www.fordownersclub.com/',vehicles:'福特 Focus RS/ST、Fiesta ST',fitment:'Focus RS：5x108',sizes:'依车型而定',style:'轻量多辐',priority:'中'},
    {name:'Motor-Talk',url:'https://www.motor-talk.de/',vehicles:'德国全品牌',fitment:'因车型而异',sizes:'依车型而定',style:'德系偏低调，关注欧标认证',priority:'中'},
    {name:'BMW-Syndikat',url:'https://www.bmw-syndikat.de/',vehicles:'德国宝马',fitment:'5x120 / 5x112',sizes:'依车型而定',style:'多辐、深凹面',priority:'中'},
    {name:'Forum Auto',url:'https://www.forum-auto.com/',vehicles:'法国综合车友社区',fitment:'因车型而异',sizes:'依车型而定',style:'综合',priority:'低'},
    {name:'DriveTribe',url:'https://www.drivetribe.com/',vehicles:'综合汽车内容社区',fitment:'不限',sizes:'依车型而定',style:'综合',priority:'低'},
    {name:'Drive2',url:'https://www.drive2.com/',vehicles:'俄语区、东欧',fitment:'因车型而异',sizes:'依车型而定',style:'综合；先评估制裁合规',priority:'暂缓'}
  ]},
  { title: '其他区域', rows: [
    {name:'みんカラ / Minkara',url:'https://minkara.carview.co.jp/',vehicles:'日本汽车改装与车主社区',fitment:'因车型而异',sizes:'依车型而定',style:'JDM 改装文化；需日语本地化',priority:'中'}
  ]}
];

const useStyles = makeStyles({
  section: { marginTop: tokens.spacingVerticalXXL },
  sectionHeading: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: tokens.spacingHorizontalM, marginBottom: tokens.spacingVerticalM },
  note: { marginTop: tokens.spacingVerticalL },
  summary: { display: 'grid', gridTemplateColumns: 'minmax(180px, 0.7fr) minmax(0, 1.3fr)', gap: tokens.spacingHorizontalM, marginTop: tokens.spacingVerticalL, marginBottom: tokens.spacingVerticalXXL, '@media(max-width:700px)': { gridTemplateColumns: '1fr' } },
  statCard: { minHeight: '112px' },
  tableFrame: { border: `1px solid ${tokens.colorNeutralStroke2}`, borderRadius: tokens.borderRadiusMedium, backgroundColor: tokens.colorNeutralBackground1, overflow: 'hidden' },
  tableScroll: { width: '100%', overflowX: 'auto', overscrollBehaviorX: 'contain', scrollbarWidth: 'auto' },
  table: { minWidth: '1120px', width: '100%', whiteSpace: 'nowrap' },
  sectionCaption: { color: tokens.colorNeutralForeground3 }
});

export function ForumsPage() {
  const styles = useStyles();
  const total = groups.reduce((sum, group) => sum + group.rows.length, 0);
  return <>
    <div className={styles.summary}>
      <Card className={styles.statCard} appearance="filled-alternative"><CardHeader header={<Text weight="semibold">收录社区</Text>} description={<Title2>{total} 个论坛 / 社区</Title2>} /></Card>
      <Card className={styles.statCard}><CardHeader header={<Text weight="semibold">首批重点开发</Text>} description={<Text weight="semibold">Bimmerpost · Audizine · MBWorld · Rennlist · Mustang6G · CorvetteForum · NASIOC · GTRLife · PistonHeads · Audi-Sport.net</Text>} /></Card>
    </div>
    {groups.map(group => <section className={styles.section} key={group.title}>
      <div className={styles.sectionHeading}><Title2>{group.title}</Title2><Caption1 className={styles.sectionCaption}>{group.rows.length} 个渠道</Caption1></div>
      <div className={styles.tableFrame}><div className={styles.tableScroll}>
        <Table className={`${styles.table} forum-directory-table`} aria-label={group.title}>
          <TableHeader><TableRow><TableHeaderCell>论坛 / 社区</TableHeaderCell><TableHeaderCell>目标车型</TableHeaderCell><TableHeaderCell>常见 PCD / 中心孔</TableHeaderCell><TableHeaderCell>常见轮毂尺寸</TableHeaderCell><TableHeaderCell>主流风格</TableHeaderCell><TableHeaderCell>优先级</TableHeaderCell></TableRow></TableHeader>
          <TableBody>{group.rows.map(row => <TableRow key={row.name}>
            <TableCell><Link href={row.url} target="_blank">{row.name}</Link></TableCell><TableCell>{row.vehicles}</TableCell><TableCell>{row.fitment}</TableCell><TableCell>{row.sizes}</TableCell><TableCell>{row.style}</TableCell><TableCell><Badge appearance="tint" color={row.priority === '高' ? 'success' : row.priority === '暂缓' ? 'danger' : row.priority === '中' ? 'informative' : 'subtle'}>{row.priority}</Badge></TableCell>
          </TableRow>)}</TableBody>
        </Table>
      </div></div>
    </section>)}
    <Card className={styles.note}><CardHeader header={<Text weight="semibold">欧洲市场合规提示</Text>} description="德国、英国等市场对轮毂可能涉及 TÜV、ABE 或当地型式认证要求。对外推广前应核实具体产品、车型及适用文件；论坛用户经验不能替代认证结论。" /></Card>
    <Card className={styles.note}><CardHeader header={<Text weight="semibold">适配数据使用说明</Text>} description="PCD、中心孔及尺寸仅为车型常见参考，不构成适配承诺。实际报价和发布产品推荐前，必须按具体车型、年款、制动系统、轴荷、ET、螺栓规格及认证要求复核。" /></Card>
  </>;
}
