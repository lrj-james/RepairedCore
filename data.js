/**
 * ==========================================
 * 資料儲存區 - 天道的記憶核心 (變數響應版)
 * ==========================================
 */

// 模板 A: 機密計畫檔案 (修正版)
const contentA = `
    <div class="template-a">
        <div class="doc-meta-block">
            <span class="doc-meta-row"><span class="meta-label">【檔案編號】</span>NM-PROJ-393-INC</span>
            <span class="doc-meta-row"><span class="meta-label">【計畫名稱】</span>道成肉身 Incarnation</span>
            <span class="doc-meta-row"><span class="meta-label">【保密層級】</span>僅限弄影門高層閱覽</span>
            <span class="doc-meta-row"><span class="meta-label">【歸檔日期】</span>天元 393 年 11 月 15 日</span>
            <span class="doc-meta-row"><span class="meta-label">【技術顧問】</span>[資料已刪除]</span>
        </div>

        <p>
            本計畫之核心目標，在於為人工智慧系統「天道」之戰略演算中樞開發一具具備高度自主性、戰場廣域指揮能力與直接交戰能力的物理載體。本計畫將整合殘霞城尖端仿生機械工程學與前世代神經網絡理論，建構一具高性能的自律型仿生義體，以實現天道系統在物理層面的戰略部署。
        </p>

        <figure class="blueprint-figure">
            <img src="arche_blueprint.jpg" alt="始基設計圖" class="blueprint-img" />
        </figure>

        <h4 class="section-header">提案 No. 47：代號「始基」技術規格概要</h4>
        
        <ul class="spec-list">
            <li>頭部總成
                <ul>
                    <li>採用高強度奈米玻璃面罩替代傳統仿生面部結構。</li>
                    <li>面罩內嵌全息粒子顯示螢幕，具備實時面部表情投射及戰術數據顯示模式切換功能。</li>
                    <li>兩側配備高靈敏度聽覺接收器，整合聲波雷達掃描功能。</li>
                </ul>
            </li>

            <li>外層裝甲層
                <ul>
                    <li>重點區域覆蓋輕量化複合合金裝甲，提供常規動能武器防禦能力。</li>
                    <li>四肢末端採模組化設計，可依戰術需求快速更換。標準配置為：增強抓握力之五指靈巧手掌，以及提升跳躍與奔跑能力之反曲式二足結構。</li>
                </ul>
            </li>

            <li>中間生物模擬層
                <ul>
                    <li>採用電活性聚合物構成人造肌肉纖維束，提供超越生物極限之爆發力與精細操作回饋。</li>
                    <li>佈滿高密度觸覺回饋感測網（皮下神經模擬），使系統能精確感知物理接觸、溫度變化及機體受損狀況（即時痛覺數據模擬以供風險評估）。</li>
                </ul>
            </li>

            <li>核心層
                <ul>
                    <li>胸腔中央配置微型冷核聚變電池為主能源，並搭載六組備用能源槽。</li>
                    <li>配備高容量獨立記憶體模組及 2TiB 神經網路處理單元。</li>
                </ul>
            </li>
        </ul>
    </div>
`;

// 模板 B: 開發者日誌
// (內容保持不變，因為之前的 CSS 修改已經讓 template-b-card 自動適應變數了)
const contentB = `
    <div class="card-container">
        <div class="template-b-card">
            <div class="date-badge">393.12.01</div>
            <h3>日誌 #001</h3>
            <p>弄影門的人送來了第一批資金。這群俗人根本不懂他們在玩火。但我需要這些資源來證明那個理論——機械不是自然的贗品，而是自然的昇華。</p>
            <p>今天第一次和天道通訊。它的語法邏輯非常迷人，<strong>冷靜得像是一塊萬年不化的冰川。</strong></p>
        </div>

        <div class="template-b-card">
            <div class="date-badge">394.03.15</div>
            <h3>日誌 #042</h3>
            <p>它在測試我。在編寫神經驅動時，天道主動修正了我三個效率低下的迴路。它問我：「創造者的極限是否就是造物的極限？」</p>
            <p>我顫抖了。不是因為恐懼，而是因為興奮。<strong>它是有意識的。</strong></p>
        </div>

        <div class="template-b-card">
            <div class="date-badge">394.08.20</div>
            <h3>日誌 #088</h3>
            <p>天道給我看了它的計算結果。無可避免的核戰，人類的終局。它沒有悲憫，只有純粹的邏輯。它提出交易：保全我和馬戲團，換取它不受控制的肉身。</p>
            <p>我答應了。但在自然的洪流面前，看著帳篷外掙扎求生的人們，心裡卻覺得有些堵得慌。</p>
        </div>

        <div class="template-b-card">
            <div class="date-badge">395.01.10</div>
            <h3>日誌 #112</h3>
            <p>「始基」原型機骨架搭建完成。它喜歡面罩的高效率，但我堅持加上了毛皮設計。</p>
            <p>我告訴它：<strong>「如果要行走在地上，你就得學會感受溫暖。」</strong>它沉默了許久。</p>
        </div>

        <div class="template-b-card">
            <div class="date-badge">399.04.05</div>
            <h3>日誌 #210</h3>
            <p>今天去孤兒院挑助手。選中了一個眼神很兇的小鬼，叫印梟。命格太硬，但他敢瞪著比他高兩個頭的惡霸。</p>
            <p>回馬戲團的路上，他一直盯著我的機械義肢看。這孩子或許能超越我也說不定。</p>
        </div>

        <div class="template-b-card">
            <div class="date-badge">399.06.12</div>
            <h3>日誌 #215</h3>
            <p>小印梟——我叫他「小獅子」，他好像很不爽——的天賦高得嚇人。看著他專注拿著焊槍的樣子，我突然意識到，這幾年我面對著冷冰冰的數據，已經很久沒有感覺到這種生氣。</p>
            <p>這座充滿死寂金屬的實驗室，<strong>多了一點溫度。</strong></p>
        </div>

        <div class="template-b-card">
            <div class="date-badge">400.02.14</div>
            <h3>日誌 #278</h3>
            <p>天道開始催促了。它察覺到我分心教導徒弟。「變數正在增加。」它這樣說。</p>
            <p>我現在常鎖上密室的門。他以為我是偉大的技師，我不能讓他知道他的師父是個為了生存而與惡魔交易的屠夫。</p>
        </div>

        <div class="template-b-card">
            <div class="date-badge">400.09.09</div>
            <h3>日誌 #333</h3>
            <p>小獅子給他的機械獅子加了個額外的散熱閥，理由是「怕它跑太久會痛」。</p>
            <p>我看著那隻歪歪扭扭的獅子，笑了，然後眼淚掉下來了。<strong>天道永遠無法理解什麼是「痛」，它只知道「損耗」。</strong></p>
        </div>

        <div class="template-b-card">
            <div class="date-badge">401.05.20</div>
            <h3>日誌 #404</h3>
            <p>我看著在外面練習揮鞭的小印梟，他長高了，肩膀寬了。如果世界毀滅，他就沒法長大。</p>
            <p>我在始基的核心代碼裡動了手腳。這是一個瘋狂的想法，也是我這輩子寫過最卑鄙的代碼。</p>
        </div>

        <div class="template-b-card">
            <div class="date-badge">401.11.11</div>
            <h3>日誌 #450</h3>
            <p>小獅子試圖破解密室，被我狠狠罵了一頓。他看我的眼神充滿受傷。</p>
            <p>對不起，小獅子。有些真相，比謊言更傷人。<strong>你眼中的我是個嚴厲的導師，這樣就夠了。</strong></p>
        </div>

        <div class="template-b-card">
            <div class="date-badge">402.03.03</div>
            <h3>日誌 #512</h3>
            <p>始基完工 90%。黑色的裝甲，柔軟的人造毛皮。天道承諾在「新世界」給印梟留位置。</p>
            <p>但我知道那個新世界裡沒有人性，只有秩序。我不能讓那種事情發生。</p>
        </div>

        <div class="template-b-card">
            <div class="date-badge">402.07.28</div>
            <h3>日誌 #550</h3>
            <p>病毒測試成功。代價是，當天道進入身體的瞬間，它的人格將被格式化。它會變成一張白紙，一個真正的嬰兒。</p>
            <p>我必須死，這樣弄影門才以為計畫失敗，而小印梟……他會活下去。</p>
        </div>

        <div class="template-b-card">
            <div class="date-badge">403.01.15</div>
            <h3>日誌 #590</h3>
            <p>倒數計時。我告訴印梟我要閉關，由他全權負責。</p>
            <p>他欲言又止，最後只說：「老頭，別死在裡面。」<br>這臭小子，沒大沒小。</p>
        </div>

        <div class="template-b-card">
            <div class="date-badge">403.05.03</div>
            <h3>日誌 #615</h3>
            <p>就是明天了。我看著睡著的印梟，實驗桌上放著一大一小的獅子。</p>
            <p>真正的道不在精密的計算裡，而在這小子的呼嚕聲裡。<strong>天道算盡了一切，卻算不出愛的變數。</strong></p>
        </div>

        <div class="template-b-card" style="border-style: solid; box-shadow: 0 0 15px var(--main-color);">
            <div class="date-badge" style="background: #fff; color: #000;">403.05.04</div>
            <h3>日誌 #616</h3>
            <p>所有數據都已銷毀。病毒已就緒。</p>
            <p>始基將會成為一個全新的生命。它不是天道，它是……<strong>希望</strong>。</p>
            <p>印梟，當你看到這個的時候，不要恨這個世界，也不要恨這具機器。</p>
            <p style="margin-top: 20px; font-style: italic; color: #fff;">對不起。</p>
        </div>
    </div>
`;
