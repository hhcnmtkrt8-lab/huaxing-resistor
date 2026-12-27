#!/usr/bin/env python3
"""Read-only thin-content audit for hx-ohm.com v45 (477 HTML files).
Writes reports/thin-content-metrics.json. Does not modify any site HTML.
"""
import os, re, json, unicodedata, hashlib
from lxml import html as LH

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'reports', 'thin-content-metrics.json')

LOCALE_DIRS = ['ar','en','es','fr','ja','ko','pt','ru']
EN_TOP={'index.html':'index.html','about-us.html':'about.html','contact-us.html':'contact.html','products-en.html':'products.html','quality-en.html':'quality.html','technical-data.html':'technical-data.html','terms.html':'terms.html'}
CJK_RANGES = [(0x3040,0x30ff),(0x3400,0x4dbf),(0x4e00,0x9fff),(0xf900,0xfaff),(0xac00,0xd7af)]

def is_cjk(ch):
    o=ord(ch)
    return any(a<=o<=b for a,b in CJK_RANGES)

EXCLUDE_XPATH = (
    './/script|.//style|.//noscript|.//template|.//svg|.//canvas|.//form|'
    './/button|.//input|.//select|.//textarea|.//nav|.//header|.//footer|'
    './/*[contains(translate(@id,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz"),"related") or '
    'contains(translate(@class,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz"),"related")]|'
    './/*[contains(translate(@class,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz"),"breadcrumb")]|'
    './/*[contains(translate(@class,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz"),"cookie")]|'
    './/*[contains(translate(@class,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz"),"modal")]|'
    './/*[contains(translate(@class,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz"),"popup")]'
)

def lang_of(rel, root_html):
    first = rel.split(os.sep)[0]
    if first in LOCALE_DIRS:
        return 'zh-CN' if False else first
    # top-level pages are Chinese
    return 'zh'

def page_type(rel):
    p = rel.replace(os.sep,'/')
    lang = p.split('/')[0] if p.split('/')[0] in LOCALE_DIRS else 'zh'
    base = p
    if lang != 'zh':
        base = p.split('/',1)[1]
    if p == '404.html': return ('404','404')
    if base in ('index.html',) and lang!='zh' or p in ('index.html','zh.html'):
        return ('home','首页')
    if base.startswith('products/') and base.endswith('.html') and base != 'products/forming.html':
        return ('product','核心产品页')
    if base == 'products/forming.html':
        return ('forming_detail','成型工艺页')
    if base in ('products.html','products-en.html'):
        return ('product_hub','产品总览页')
    names = os.path.basename(base).replace('.html','')
    if '-alternative' in names or names in ('koa-mos-alternative',):
        return ('alternative','大牌替代页')
    if names in ('ul-1412-fusible-resistors','iec-61000-4-5-surge-resistors','iec-62368-1-bleeder-resistors'):
        return ('safety','安规浪涌页')
    if names in ('preformed-axial-resistors','fbt-5mm-vertical-taped-resistors','insulated-sleeve-resistors'):
        return ('forming','成型编带页')
    if base.startswith('solutions/'):
        return ('guide','行业指南/专题页')
    if base.startswith('technical/notes/'):
        return ('note','技术笔记')
    if base.startswith('technical/'):
        return ('technical','技术资料页')
    if base.startswith('quality/'):
        return ('quality','质量与合规页')
    if base in ('quality.html','quality-en.html'):
        return ('quality','质量与合规页')
    if base in ('news.html',):
        return ('news','News & Insights 列表')
    if base in ('about.html','about-us.html'):
        return ('about','About')
    if base in ('contact.html','contact-us.html'):
        return ('contact','Contact')
    if base in ('terms.html','terms-zh.html'):
        return ('legal','Terms')
    if base in ('technical-data.html','technical-data-zh.html'):
        return ('technical','技术资料页')
    return ('other','其他')

def clean_text(s):
    s = unicodedata.normalize('NFKC', s)
    return re.sub(r'\s+',' ',s).strip()

def metrics_for(path):
    raw = open(path, 'rb').read()
    doc = LH.fromstring(raw)
    title = (doc.xpath('//title/text()') or [''])[0].strip()
    h1 = ' | '.join(clean_text(''.join(x.itertext())) for x in doc.xpath('//h1') )[:200]
    main = doc.xpath('//main[@id="main-content"]')
    if not main: main = doc.xpath('//main')
    main = main[0] if main else doc
    for bad in main.xpath(EXCLUDE_XPATH):
        p = bad.getparent()
        if p is not None: p.remove(bad)
    txt = clean_text(''.join(main.itertext()))
    # word-equivalent units: CJK/kana/hangul chars each = 1; other word tokens = 1
    tokens = re.findall(r"[A-Za-zÀ-ÖØ-öø-ÿĀ-ɏА-яЁё\u0370-\u03ff\u0590-\u05ff]+(?:['’\-][A-Za-zÀ-ÖØ-öø-ÿĀ-ɏА-яЁё\u0370-\u03ff\u0590-\u05ff]+)*|\d+(?:[.,]\d+)?[A-Za-z%°Ωμµ/]*", txt)
    cjk = sum(1 for c in txt if is_cjk(c))
    ewu = len(tokens) + cjk
    chars = len(re.sub(r'\s','',txt))
    # headings after exclusion
    h2 = [clean_text(''.join(x.itertext())) for x in main.xpath('.//h2')]
    h3 = [clean_text(''.join(x.itertext())) for x in main.xpath('.//h3')]
    # tables: count only tables with at least 2 data rows / 2 columns (parameter tables)
    tables = main.xpath('.//table')
    param_tables = 0
    table_rows = 0
    for t in tables:
        rows = t.xpath('./tbody/tr|./tr|./thead/tr')
        table_rows += len(rows)
        if len(rows) >= 3:
            param_tables += 1
    faq_dom = len(main.xpath('.//details[contains(@class,"faq") or contains(@class,"fx-faq")]'))
    # JSON-LD types (whole document)
    ld_types=[]; ld_faq_q=0; ld_faq=0; ld_cert=0
    for sc in doc.xpath('//script[@type="application/ld+json"]/text()'):
        try: j=json.loads(sc)
        except Exception: continue
        def walk(x):
            nonlocal ld_faq_q, ld_faq, ld_cert
            if isinstance(x,dict):
                t=x.get('@type')
                if t:
                    if isinstance(t,list): ld_types.extend(t)
                    else: ld_types.append(t)
                    if t=='FAQPage': ld_faq+=1
                    if t=='Question': ld_faq_q+=1
                    if t in ('Certification','Accreditation'): ld_cert+=1
                for v in x.values(): walk(v)
            elif isinstance(x,list):
                for v in x: walk(v)
        walk(j)
    faq = max(faq_dom, ld_faq_q)
    # numeric/measurement evidence density (distinct measurement strings)
    meas = re.findall(r'\d+(?:[.,]\d+)?\s?(?:kV|kV|V|W|WS|Ω|ohm|kΩ|MΩ|ohm|ppm|mm|°C|℃|%|Hz|kHz|MHz|s\b|ms\b|µs\b|A\b|mA\b)', txt, re.I)
    meas_set = set(m.lower().replace(' ','') for m in meas)
    std = sorted(set(re.findall(r'(?:IEC|ISO|UL|CQC|AEC-Q200|EN|GB/T|RoHS|REACH|JIS|EIA)\s?[0-9\-]+(?:-[0-9]+)?', txt)))
    certs = sorted(set(re.findall(r'(?:CQC\d{8,}|UL\s?(?:File\s?)?E?\d{4,}|ISO\s?9001|IEC\s?6\d{4}(?:-\d+)?|UL\s?1412|AEC-Q200)', txt)))
    # module keyword flags (multilingual, lowercased)
    low = txt.lower()
    def has(*ws): return any(w.lower() in low for w in ws)
    flags = {
      'derating': has('derat','降额','降額','軽減','경감','derate','derating','снижен','dimensionnement','réduction de puissance','derrateo','derivação'),
      'thermal': has('thermal','温升','溫升','温度上昇','온도 상승','температур','dissipation','dissipação','disipación','thermique'),
      'failure': has('failure mode','失效模式','故障模式','故障モード','고장 모드','отказ','failure','void','crack','开裂','電弧','arc','arcing','open-circuit','open circuit','融断','fusing'),
      'construction': has('ceramic','瓷棒','ceramic rod','porcelain','コア','세라믹','керамическ','construction','construction &','結構','结构'),
      'solderability': has('solderab','可焊性','はんだ付け性','납땜성','паяем','soudabilité','soldabilidade','soldabilidad'),
      'packaging': has('packaging','包装','包装規格','포장','упаковка','embalagem','embalaje','conditionnement','T52','T63','FBT'),
      'tldr': has('tl;dr','tldr','工程替代结论','替代结论','engineering verdict','bottom line','querschnitt','dictamen','veredicto'),
      'sqe': has('sqe','validation checklist','验证清单','驗證清單','確認チェック','검증 체크리스트','проверочный чек-лист','lista de verificación','checklist de validação','liste de contrôle'),
      'decision_matrix': has('decision matrix','选型矩阵','選型矩陣','decision guide','which series','怎么选','怎麼選','どれを選ぶ','선택 기준','matriz de decisão','matrice de décision'),
      'standard_clause': has('clause','条款','條款','条項','조항','пункт','1.2/50','8/20'),
      'lcsc': has('lcsc','#12344','12344'),
      'iqc': has('iqc'),
      'ipqc': has('ipqc'),
      'oqc': has('oqc'),
      'lead_time': has('lead time','交期','納期','납기','срок поставки','delai','prazo de entrega','plazo de entrega'),
      'surge_1_2_50': has('1.2/50'),
      'surge_8_20': has('8/20'),
      'aec_q200': has('aec-q200'),
      'tcr': has('tcr','温漂','温度係数','온도 계수','ткс'),
    }
    return {
      'path': path, 'title': title, 'h1': h1, 'ewu': ewu, 'chars': chars,
      'latin_tokens': len(tokens), 'cjk_chars': cjk, 'h2_count': len(h2), 'h3_count': len(h3),
      'h2': h2, 'h3': h3, 'tables': len(tables), 'param_tables': param_tables,
      'table_rows': table_rows, 'faq_count': faq, 'faq_dom': faq_dom, 'faq_schema_questions': ld_faq_q,
      'has_faq_schema': ld_faq>0, 'ld_types': sorted(set(ld_types)),
      'measurement_tokens': len(meas), 'measurement_distinct': len(meas_set),
      'standards': std, 'cert_refs': certs, 'flags': flags,
    }

def main():
    pages=[]
    for dirpath, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if d not in ('.git','reports','assets','node_modules')]
        for fn in files:
            if not fn.endswith('.html'): continue
            full=os.path.join(dirpath,fn)
            rel=os.path.relpath(full,ROOT)
            typ, typ_label = page_type(rel)
            m=metrics_for(full)
            m['type']=typ; m['type_label']=typ_label
            rl=rel.replace(os.sep,'/')
            first=rl.split('/')[0]
            if rl=='zh.html': m['lang'],m['route']='zh','index.html'
            elif rl=='404.html': m['lang'],m['route']='zh','404.html'
            elif first in LOCALE_DIRS: m['lang'],m['route']=first,rl.split('/',1)[1]
            elif rl in EN_TOP: m['lang'],m['route']='en',EN_TOP[rl]
            elif rl in ('technical-data-zh.html',): m['lang'],m['route']='zh','technical-data.html'
            elif rl in ('terms-zh.html',): m['lang'],m['route']='zh','terms.html'
            else: m['lang'],m['route']='zh',rl
            m['rel']=rl
            m['url']='https://hx-ohm.com/'+m['rel']
            pages.append(m)
    # sitemap
    sm=open(os.path.join(ROOT,'sitemap.xml'),encoding='utf-8').read()
    locs=re.findall(r'<loc>(.*?)</loc>',sm)
    out={'generated':'2026-12-27','root':ROOT,'sitemap_urls':len(locs),'html_files':len(pages),'pages':pages}
    json.dump(out, open(OUT,'w',encoding='utf-8'), ensure_ascii=False, indent=1)
    print('wrote', OUT, len(pages), 'pages; sitemap', len(locs))

if __name__=='__main__':
    main()
