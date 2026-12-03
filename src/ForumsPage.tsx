import * as React from 'react';
import {
  AnalyticalTable,
  FilterBar,
  FilterGroupItem,
  Input,
  Link,
  Option,
  Select,
  Tag,
  Text,
  Title
} from '@ui5/webcomponents-react';

type Forum = { name: string; url: string; vehicles: string; style: string; priority: string };
const groups: { title: string; rows: Forum[] }[] = [
  { title: '美国论坛 · 德系车', rows: [
    {name:'Bimmerpost',url:'https://www.bimmerpost.com/',vehicles:'宝马 F30/F8x M3·M4/G20/G80·G82',style:'多辐、深凹面、网状',priority:'高'},
    {name:'Bimmerfest',url:'https://www.bimmerfest.com/',vehicles:'宝马全系综合',style:'多辐、网状',priority:'中'},
    {name:'Audizine',url:'https://www.audizine.com/',vehicles:'奥迪 A3/S3/RS3、A4/S4、RS5',style:'多辐、轻量化、网状',priority:'高'},
    {name:'VWVortex',url:'https://www.vwvortex.com/',vehicles:'高尔夫 GTI/R、Jetta，兼有奥迪',style:'轻量多辐、复古网状',priority:'中'},
    {name:'MBWorld',url:'https://mbworld.org/',vehicles:'奔驰 C63/E63 AMG、C/E 级',style:'深凹面、多辐、两片式',priority:'高'},
    {name:'BenzWorld',url:'https://www.benzworld.org/',vehicles:'奔驰综合',style:'多辐、运动风',priority:'中'},
    {name:'Rennlist',url:'https://rennlist.com/',vehicles:'保时捷 911（991/992）、718',style:'中心锁、轻量化单片、复古风',priority:'高'},
    {name:'Pelican Parts',url:'https://forums.pelicanparts.com/',vehicles:'保时捷 911、Cayman/Boxster',style:'复古、经典造型',priority:'中'},
    {name:'6SpeedOnline',url:'https://www.6speedonline.com/',vehicles:'保时捷及各类高性能车',style:'高端定制、中心锁',priority:'中'}
  ]},
  { title: '美国论坛 · 美系肌肉车与跑车', rows: [
    {name:'Mustang6G',url:'https://www.mustang6g.com/',vehicles:'福特野马 S550',style:'深凹面、赛道风、拉力风',priority:'高'},
    {name:'SVTPerformance',url:'https://www.svtperformance.com/',vehicles:'野马 GT500、SVT 车型',style:'赛道风、深凹面',priority:'中'},
    {name:'Camaro5 / Camaro6',url:'https://www.camaro5.com/',vehicles:'科迈罗 5/6 代',style:'深凹面、复古肌肉',priority:'中'},
    {name:'CorvetteForum',url:'https://www.corvetteforum.com/',vehicles:'克尔维特 C7、C8',style:'多辐、轻量化、赛道风',priority:'高'},
    {name:'SRTForums',url:'https://www.srtforums.com/',vehicles:'道奇 Challenger/Charger Hellcat',style:'深凹面、复古肌肉',priority:'中'},
    {name:'LXForums',url:'https://www.lxforums.com/',vehicles:'道奇 Charger/Challenger、300',style:'大尺寸、深凹面',priority:'低'}
  ]},
  { title: '美国论坛 · 日系与其他', rows: [
    {name:'NASIOC',url:'https://forums.nasioc.com/',vehicles:'斯巴鲁 WRX/STI',style:'拉力风、轻量多辐、金色',priority:'高'},
    {name:'GTRLife',url:'https://www.gtrlife.com/',vehicles:'日产 GT-R R35',style:'超轻锻造、网状、赛道风',priority:'高'},
    {name:'FT86Club',url:'https://www.ft86club.com/',vehicles:'丰田 GR86、斯巴鲁 BRZ',style:'轻量化、复古网状、stance',priority:'中'},
    {name:'Honda-Tech',url:'https://honda-tech.com/',vehicles:'本田 Civic、S2000 等',style:'轻量化、复古',priority:'低'},
    {name:'CivicX',url:'https://www.civicx.com/',vehicles:'本田 Civic X / Type R',style:'轻量多辐、赛道风',priority:'中'},
    {name:'Acurazine',url:'https://acurazine.com/',vehicles:'讴歌 TLX Type S、NSX',style:'运动风',priority:'低'},
    {name:'S2KI',url:'https://www.s2ki.com/',vehicles:'本田 S2000',style:'复古网状、轻量化',priority:'中'},
    {name:'ClubLexus',url:'https://www.clublexus.com/',vehicles:'雷克萨斯 IS/RC/RC F/LC',style:'运动、深凹面',priority:'中'},
    {name:'EvolutionM',url:'https://www.evolutionm.net/',vehicles:'三菱 Lancer Evo',style:'拉力风、轻量化',priority:'低'},
    {name:'Miata.net',url:'https://forum.miata.net/',vehicles:'马自达 MX-5',style:'复古、轻量化',priority:'低'},
    {name:'My350z / MyG37',url:'https://my350z.com/',vehicles:'日产 350Z/370Z、英菲尼迪 G37',style:'多辐、深凹面',priority:'低'}
  ]},
  { title: '美国论坛 · 电动车、越野与皮卡', rows: [
    {name:'Tesla Motors Club',url:'https://teslamotorsclub.com/',vehicles:'特斯拉 Model 3/Y/S/X',style:'轻量化、空气动力学造型',priority:'高'},
    {name:'JL Wrangler Forums',url:'https://www.jlwranglerforums.com/',vehicles:'Jeep Wrangler JL',style:'越野风、深凹面',priority:'中'},
    {name:'JK-Forum',url:'https://www.jk-forum.com/',vehicles:'Jeep Wrangler JK',style:'越野风',priority:'低'},
    {name:'F150Forum',url:'https://www.f150forum.com/',vehicles:'福特 F-150',style:'大尺寸、深凹面、越野',priority:'中'}
  ]},
  { title: '英国与欧洲论坛', rows: [
    {name:'PistonHeads',url:'https://www.pistonheads.com/',vehicles:'全品牌性能车',style:'高端定制、运动风',priority:'高'},
    {name:'ScoobyNet',url:'https://www.scoobynet.com/',vehicles:'斯巴鲁及性能车',style:'拉力风',priority:'中'},
    {name:'Audi-Sport.net',url:'https://www.audi-sport.net/',vehicles:'奥迪 RS/S 系列',style:'多辐、网状',priority:'高'},
    {name:'Ford Owners Club',url:'https://www.fordownersclub.com/',vehicles:'福特 Focus RS/ST、Fiesta ST',style:'轻量多辐',priority:'中'},
    {name:'Motor-Talk',url:'https://www.motor-talk.de/',vehicles:'德国全品牌',style:'德系偏低调，关注欧标认证',priority:'中'},
    {name:'BMW-Syndikat',url:'https://www.bmw-syndikat.de/',vehicles:'德国宝马',style:'多辐、深凹面',priority:'中'},
    {name:'Forum Auto',url:'https://www.forum-auto.com/',vehicles:'法国综合车友社区',style:'综合',priority:'低'},
    {name:'DriveTribe',url:'https://www.drivetribe.com/',vehicles:'综合汽车内容社区',style:'综合',priority:'低'},
    {name:'Drive2',url:'https://www.drive2.com/',vehicles:'俄语区、东欧',style:'综合；先评估制裁合规',priority:'暂缓'}
  ]},
  { title: '其他区域', rows: [
    {name:'みんカラ / Minkara',url:'https://minkara.carview.co.jp/',vehicles:'日本汽车改装与车主社区',style:'JDM 改装文化；需日语本地化',priority:'中'}
  ]}
];


const makerCatalog:{name:string;domain:string;terms:string[]}[]=[
{name:'BMW',domain:'bmw.com',terms:['宝马','Bimmer']},{name:'Audi',domain:'audi.com',terms:['奥迪','Audi']},{name:'Volkswagen',domain:'vw.com',terms:['高尔夫','Jetta','VW']},{name:'Mercedes-Benz',domain:'mercedes-benz.com',terms:['奔驰','Mercedes','Benz']},{name:'Porsche',domain:'porsche.com',terms:['保时捷','Porsche']},{name:'Ford',domain:'ford.com',terms:['福特','Ford','野马','F-150']},{name:'Chevrolet',domain:'chevrolet.com',terms:['科迈罗','克尔维特','Corvette','Camaro']},{name:'Dodge',domain:'dodge.com',terms:['道奇','Dodge','Challenger','Charger']},{name:'Subaru',domain:'subaru.com',terms:['斯巴鲁','Subaru','WRX','BRZ']},{name:'Nissan',domain:'nissanusa.com',terms:['日产','Nissan','GT-R','350Z','370Z']},{name:'Toyota',domain:'toyota.com',terms:['丰田','Toyota','GR86']},{name:'Honda',domain:'automobiles.honda.com',terms:['本田','Honda','Civic','S2000']},{name:'Acura',domain:'acura.com',terms:['讴歌','Acura','NSX','TLX']},{name:'Lexus',domain:'lexus.com',terms:['雷克萨斯','Lexus']},{name:'Mitsubishi',domain:'mitsubishi-motors.com',terms:['三菱','Mitsubishi','Evo']},{name:'Mazda',domain:'mazda.com',terms:['马自达','Mazda','MX-5']},{name:'Tesla',domain:'tesla.com',terms:['特斯拉','Tesla','Model 3','Model Y']},{name:'Jeep',domain:'jeep.com',terms:['Jeep','Wrangler']}
];
function getMakers(vehicles:string){return makerCatalog.filter(m=>m.terms.some(t=>vehicles.toLowerCase().includes(t.toLowerCase()))).map(m=>m.name);}


type Priority = 'all' | '高' | '中' | '低' | '暂缓';
type ForumFilterContextValue = {
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
  priority: Priority;
  setPriority: React.Dispatch<React.SetStateAction<Priority>>;
};
const ForumFilterContext = React.createContext<ForumFilterContextValue | null>(null);

export function ForumFilterProvider({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = React.useState('');
  const [priority, setPriority] = React.useState<Priority>('all');
  const value = React.useMemo(() => ({ query, setQuery, priority, setPriority }), [query, priority]);
  return <ForumFilterContext.Provider value={value}>{children}</ForumFilterContext.Provider>;
}

function useForumFilters() {
  const context = React.useContext(ForumFilterContext);
  if (!context) throw new Error('ForumFilterProvider is missing');
  return context;
}

function PdsPureButton({ onClick, children, label }: { onClick: () => void; children: string; label: string }) {
  return React.createElement('p-button-pure', {
    type: 'button',
    icon: 'close',
    'hide-label': 'true',
    'aria-label': label,
    onClick
  }, children);
}

export function ForumFilterHeader() {
  const { query, setQuery, priority, setPriority } = useForumFilters();
  return (
    <div className="uranus-filter-controls">
      <label className="uranus-field uranus-field--search">
        <span>关键词</span>
        <input
          type="search"
          value={query}
          placeholder="搜索论坛、制造商或改装风格"
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <label className="uranus-field uranus-field--priority">
        <span>优先级</span>
        <select value={priority} onChange={(event) => setPriority(event.target.value as Priority)}>
          <option value="all">全部渠道</option>
          <option value="高">高优先级</option>
          <option value="中">中优先级</option>
          <option value="低">低优先级</option>
          <option value="暂缓">暂缓</option>
        </select>
      </label>
      <button className="uranus-clear-button" type="button" onClick={() => { setQuery(''); setPriority('all'); }}>
        CLEAR ALL <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}

export function ForumsPage() {
  const { query, priority } = useForumFilters();
  const filteredGroups = React.useMemo(() => groups.map((group) => ({
    ...group,
    rows: group.rows.filter((row) => {
      const matchesPriority = priority === 'all' || row.priority === priority;
      const searchable = `${row.name} ${getMakers(row.vehicles).join(' ')} ${row.style} ${row.priority}`.toLocaleLowerCase();
      return matchesPriority && (!query.trim() || searchable.includes(query.trim().toLocaleLowerCase()));
    })
  })).filter((group) => group.rows.length > 0), [priority, query]);

  const visibleTotal = filteredGroups.reduce((sum, group) => sum + group.rows.length, 0);

  return (
    <div className="uranus-forum-content">
      <div className="uranus-result-line">
        <span>显示渠道 <strong>{visibleTotal}</strong></span>
        <span>GLOBAL COMMUNITY SOURCES</span>
      </div>
      {filteredGroups.length === 0 ? (
        <div className="uranus-empty-state">
          <p-heading tag="h3" size="lg">没有匹配的渠道</p-heading>
          <p-text color="contrast-medium">请调整搜索关键词或优先级筛选条件</p-text>
        </div>
      ) : filteredGroups.map((group, groupIndex) => (
        <section className="uranus-forum-section" key={group.title}>
          <div className="uranus-section-heading">
            <div>
              <span className="uranus-section-index">{String(groupIndex + 1).padStart(2, '0')}</span>
              <p-heading tag="h3" size="lg">{group.title}</p-heading>
            </div>
            <span className="uranus-group-count">{String(group.rows.length).padStart(2, '0')} CHANNELS</span>
          </div>
          <div className="uranus-table-scroll">
            <table className="uranus-forum-table">
              <thead>
                <tr>
                  <th>论坛 / 社区</th>
                  <th>制造商</th>
                  <th>主流改装风格</th>
                  <th>优先级</th>
                </tr>
              </thead>
              <tbody>
                {group.rows.map((row) => {
                  const manufacturers = getMakers(row.vehicles);
                  const priorityClass = row.priority === '高' ? 'priority-high' : row.priority === '中' ? 'priority-medium' : row.priority === '低' ? 'priority-low' : 'priority-deferred';
                  return (
                    <tr key={row.name}>
                      <td className="forum-name">
                        <a href={row.url} target="_blank" rel="noreferrer">{row.name}</a>
                      </td>
                      <td>{manufacturers.length ? manufacturers.join(' / ') : '多品牌'}</td>
                      <td>{row.style}</td>
                      <td><span className={`uranus-priority ${priorityClass}`}>{row.priority}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}
