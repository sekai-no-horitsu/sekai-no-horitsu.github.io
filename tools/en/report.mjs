// 毎月の報告（日本語のMarkdown）を英語にする。決まった文は表で、国名と題名は渡された対訳で置き換える。
export const REASON={
'旧アドレスが新しいアドレスへ自動で転送される。移った時期は不明':'The old address redirects automatically to a new one. The date of the move is unknown',
'ページが見つからない':'Page not found',
'ページが見つからず、サイトの表紙も閲覧を断るため、移転先を確かめられない':'The page was not found and the front page also refuses access, so the new location could not be confirmed',
'サイトが保守中':'Site under maintenance',
'最高裁判所のサイトが保守中と表示し、判決集を開けない':'The Supreme Court site shows a maintenance notice and the reports cannot be opened',
'サイト内でページの場所が変わり、転送先で題名が一致した':'The page moved within the site, and the title matched at the new address',
'官報PDFの保管場所が変わり、転送先で同じ号のPDFが開いた':'Gazette PDFs moved, and the same issue opened at the new address',
'掲載元の説明を直し、最新版でないことを注記した':'Corrected the description of the source and noted that it is not the latest version',
'法令データベースが新しいサイトへ移り、同じ法令が開いた':'The legislation database moved to a new site, and the same law opened there',
'掲載元の説明を実際のサイトに合わせた':'Corrected the description to match the actual site',
'示しているのが最新版でないことを注記した':'Noted that the version shown is not the latest',
'枝のページが法令本体のページへ転送されるため、本体に差し替えた':'The sub-page redirects to the main page of the law, so the link was changed to the main page',
'日本語どうしの対照になっていたため、裁判所の英語資料にある訳語との対照に改めた':'The terms table was Japanese to Japanese, so it was changed to the terms used in the courts\' English materials',
'司法サイトの表紙は開くが、表紙から案内されている中のページが見つからない':'The front page of the judiciary\'s site opens, but the pages it links to are not found',
'官報サイトの旧アドレスが見つからない。新しい検索は人の操作による確認を求める':'The old address on the gazette site is not found. The new search requires human verification',
'旧アドレスは無関係な一覧へ転送される。著作権法の置き場は確かめられなかった':'The old address redirects to an unrelated list. The location of the copyright law could not be confirmed',
'公式サイトの旧アドレスが見つからない。現在のアドレスは確かめられなかった':'The old address on the official site is not found. The present address could not be confirmed',
'議会の文書庫の中のページが見つからず、一覧もサーバーの誤りになる':'The page in the parliament\'s archive is not found, and the list also returns a server error',
'議会のサイトが保守中と表示し、中のページが開けない':'The parliament\'s site shows a maintenance notice and its pages cannot be opened',
'検察庁サイトの掲載アドレスが見つからない。同じサイトの4件が同時に開けず、サイト全体の変更か障害かを決められない':'The address on the prosecution service\'s site is not found. Four links to the same site failed together, so it is unclear whether the whole site changed or is faulty',
'ページを開いて確かめ、重複をまとめた先として説明を改めた':'Opened and confirmed the page, and revised the description after merging a duplicate',
'旧アドレスは見つからない。同じ法務総裁府の法令集（S05780）が別に収録済みのため、一つにまとめた':'The old address is not found. The same collection of the Attorney General\'s Chambers (S05780) was already listed, so the two were merged',
'最高裁判所の判決一覧（S03230）へ転送されるため、重複を一つにまとめた':'It redirects to the Supreme Court\'s list of judgments (S03230), so the duplicates were merged',
'別の番号（S05821）で収録済みの同じ資料へ転送されるため、重複を一つにまとめた':'It redirects to the same material already listed under another number (S05821), so the duplicates were merged',
'リンク先を国際機関の収録に改めたため':'The link was changed to an international body\'s copy',
'政府サイトのPDFと案内ページがどちらも見つからない。移転先が分からないため、世界知的所有権機関の収録に改めた':'Neither the PDF nor the guide page on the government site is found. The new location is unknown, so the link was changed to the WIPO copy',
'リンク先を、制定時の条文から改正を反映した条文に改めたため':'The link was changed from the text as enacted to the text as amended',
'旧アドレスは州務長官の表紙へ転送される。表紙が行政規則の行き先として新しいサイトを案内している。新しいサイトは自動の閲覧を受け付けない':'The old address redirects to the Secretary of State\'s front page, which points to a new site for the administrative rules. The new site does not accept automated access',
'旧アドレスは見つからない。同じ議会サイトの別のアドレスに州憲法の全文がある':'The old address is not found. The full state constitution is at another address on the same legislature site',
'旧アドレスは見つからない。法務長官府の表紙が、法令の置き場として新しいサイトを案内している':'The old address is not found. The front page of the Office of the Attorney General points to a new site for legislation',
'旧アドレスは表紙へ転送される。同じサイトの裁判所制度の案内に改めた':'The old address redirects to the front page. The link was changed to the guide to the court system on the same site',
'制定時の条文のPDFは見つからない。同じ公式サイトの、改正を反映した条文に改めた':'The PDF of the text as enacted is not found. The link was changed to the text as amended on the same official site',
'旧アドレスは監督機関の案内ページへ転送される。法令の一覧はそのページにある':'The old address redirects to the supervisory authority\'s guide page, which contains the list of legislation',
'旧アドレスは見つからない。官報サイトの表紙が法律の一覧として新しいアドレスを案内している':'The old address is not found. The front page of the gazette site gives a new address for the list of laws',
'旧アドレスは見つからない。同じサイトの判決一覧に改めた':'The old address is not found. The link was changed to the list of judgments on the same site',
'旧アドレスは「ファイルがない」という案内へ転送される。同じ法令の、改正を反映した条文に改めた':'The old address redirects to a “file not found” notice. The link was changed to the text of the same law as amended'};
export const CLASS={'新設':'New','移転':'Moved','拡充':'Expanded','縮小':'Reduced','廃止':'Closed','新規発見':'Newly found','訂正':'Corrected','確認':'Checked','一時的障害':'Temporary fault','未確定':'Undetermined'};
const LINE={
'# 『世界の法情報』2026年12月 準備号':'# World Legal Information, December 2026 (preparatory issue)',
'第3版の公開に合わせた準備号。今後の比較の起点となる数字を記録する。集計日は2026年12月25日。観測の方法と用語の意味は[判定と分類の基準](method.html)にある。':'A preparatory issue to accompany version 3, recording the figures from which later comparisons will start. Figures are as of December 25, 2026. The method and terms are explained in [Criteria and definitions](method.html).',
'## 1 今月の概況':'## 1 Overview',
'『世界の法律』は12月24日に6か国の試作版から始まり、25日に220の国と地域、アメリカの50州とワシントンD.C.を収めるところまで広がった。**この増加はすべて、このサイトの調査範囲が広がったことによる。世界の法情報の公開が進んだことを示すものではない。**':'Laws of the World began on December 24 as a trial covering six countries and by December 25 had grown to 220 countries and territories, the 50 U.S. states and Washington, D.C. **All of this increase came from our wider survey. It does not show that legal information around the world became more open.**',
'公開に合わせて、最初の接続の点検を行った。6,716件のうち4,697件は、下の172件の転送を含めて取得できた。1,977件は、サイトが自動の閲覧を拒むなどの理由で、変化の有無を確認できなかった。見つからないページと、サイトの表紙へ送られるページは42件、ほかのアドレスへ送られるページは172件であった。これらを調べ、77件を移転先のアドレスに改め、12件に未確定または一時的障害の印を付けた。ほかの収録と重複していた3件は一つにまとめた。':'The first connection check was made at the time of publication. Of 6,716 links, 4,697 were retrieved, including the 172 redirects below. For 1,977, whether anything had changed could not be confirmed, for example because the site refuses automated access. Pages not found or sent to a front page numbered 42, and pages redirected to another address 172. After looking into these, 77 were changed to their new addresses and 12 were marked undetermined or temporary fault. Three that duplicated other entries were merged.',
'毎月の観測は2027年1月に始める。本号には、公開の拡大や縮小として確かめられた記事はない。':'Monthly observation starts in January 2027. This issue contains nothing confirmed as an expansion or reduction of public access.',
'## 2 データベースの更新実績':'## 2 Changes to the database',
'| 項目 | 今月 | 前月との差 | 前年同月との差 |':'| Item | This month | Change from last month | Change from a year earlier |',
'### 接続の点検':'### Connection check','| 結果 | 件数 |':'| Result | Links |',
'点検日は2026-12-25。「閲覧拒否」「サイト障害」「証明書」「接続不可」はリンク切れを意味しない。変化の有無を確認できなかったものとして扱う。':'Checked on 2026-12-25. “Access refused”, “Site fault”, “Certificate” and “No connection” do not mean broken links. They are treated as cases where change could not be confirmed.',
'## 3 新たに公開された法情報':'## 3 Newly published legal information','確認したものはない。':'None confirmed.','## 4 新たに発見・収録した既存の法情報':'## 4 Existing sources newly found and listed','加えたものはない。':'None added.','## 5 移転・廃止・公開範囲の縮小等':'## 5 Moves, closures and reductions',
'移転：国・地域と州で30、67件。旧アドレスが新しいアドレスへ自動で転送される。移った時期は不明。確認日は2026-12-25。':'Moved: 67 links in 30 countries, territories and states. The old addresses redirect automatically to new ones. The date of the move is unknown. Checked on 2026-12-25.',
'## 6 注目すべき国・地域の動向':'## 6 Notable developments','一回目の点検であり、前の月と比べられない。国や地域の動向として述べられる変化はない。':'This is the first check, so no comparison with an earlier month is possible. There is no change to report as a development in any country.',
'## 7 複数の国・地域に共通する傾向':'## 7 Trends across countries','移転の77件は、法情報の公開が広がったことも狭まったことも示さない。多くは資料がそのままで、アドレスだけが変わったものである。移った時期も分からないため、12月に起きた変化として数えることはできない。傾向を述べられるだけの事例はまだない。':'The 77 moves do not show that public access widened or narrowed. In most cases the material is the same and only the address changed. Because the dates are unknown, they cannot be counted as changes that happened in December. There are not yet enough cases to describe a trend.',
'## 8 未確認事項と今後の調査課題':'## 8 Unconfirmed points and future work','このほかの課題を記す。':'Other points:',
'- 自動の閲覧を拒むサイトと接続できないサイトの1,977件は、別の方法で確かめる必要がある。点検はアメリカのデータセンターから行うため、接続元を国内に限るサイトは開けないと考えられる。':'- The 1,977 links to sites that refuse automated access or cannot be reached need checking in another way. The check runs from a data center in the United States, so sites limited to domestic access probably cannot be opened.',
'- 公開状況の表には「未調査」が残る。多いのは司法統計、下級審の判例、公式英訳、議会資料である。':'- “Not yet surveyed” remains in the availability table, most often for judicial statistics, lower-court case law, official English translations and parliamentary records.',
'- 世界の側で起きた変化を月ごとに比べられるのは、2回目の点検が終わってからになる。':'- Month-by-month comparison of changes in the world will be possible only after the second check.'};
const CELL={'国と地域':'Countries and territories','法域':'Jurisdictions','情報源（重複を除く）':'Sources (without duplicates)','掲載':'Entries','新規収録':'Newly listed','変更':'Changed','掲載終了':'Ended','接続確認済み':'Verified','題名照合済み':'Title matched','要手動確認':'Needs manual check','成功':'Success','閲覧拒否':'Access refused','接続不可':'No connection','転送':'Redirected','証明書':'Certificate','見つからない':'Not found','サイト障害':'Site fault','表紙へ転送':'Redirected to front page'};
// title(記録番号, 日本語の題名) と name(日本語の国名) は呼び出す側が渡す
export const report=(t,title,name)=>t.replace(/\r/g,'').split('\n').map(l=>{if(!l.trim()||/^\|[-|]+\|$/.test(l))return l;if(LINE[l])return LINE[l];
 let m=l.match(/^\| ([^|]+) \|(.*)$/);if(m&&CELL[m[1]])return`| ${CELL[m[1]]} |${m[2].replaceAll('―','–')}`;
 m=l.match(/^- (\S+?)：([^「]+)「(.*)」。(.*)（確認日 ([\d-]+)、(?:\[根拠\]\(([^)]+)\)、)?記録 (C\d+)）$/);
 if(m&&CLASS[m[1]])return`- ${CLASS[m[1]]}: ${name(m[2])}, “${title(m[7],m[3])}”. ${REASON[m[4]]||m[4]} (checked ${m[5]}${m[6]?`, [source](${m[6]})`:''}, record ${m[7]})`;
 m=l.match(/^- ([^：「]+)：(「.*)$/);if(m)return`- ${name(m[1])}: `+m[2].replace(/「((?:[^「」]|「[^」]*」)*)」（\[根拠\]\(([^)]*)\)、(C\d+)）/g,(x,a,u,c)=>`“${title(c,a)}” ([source](${u}), ${c})`).replace(/、ほか(\d+)件$/,', and $1 more').replaceAll('）、“','), “').replaceAll(')、“','), “');
 return l}).join('\n');
