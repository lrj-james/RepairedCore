/**
 * ==========================================
 * 資料儲存區 - 天道的記憶核心 (移除日誌標題版)
 * ==========================================
 */

// 模板 A: 機密計畫檔案 (維持不變)
const contentA = `
    <div class="template-a">
        <div style="border-bottom: 2px solid #f00; padding-bottom: 10px; margin-bottom: 20px;">
            <h3 style="margin: 0; color: #fff;">[絕密檔案]: 道成肉身計畫</h3>
            <small style="color: #ff5f5f; letter-spacing: 1px;">PROJECT INCARNATION / FILE NO. NM-PROJ-393-INC</small>
        </div>
        
        <p>
            <strong>【歸檔日期】：</strong> 天元 393 年 11 月 15 日<br>
            <strong>【保密層級】：</strong> <span style="color: #fff; font-weight: bold;">絕密</span>（僅限弄影門高層與首席技術顧問閱覽）<br>
            <strong>【技術顧問】：</strong> [資料已刪除]
        </p>

        <h4 style="color: #ff5f5f; margin-top: 30px;">1. 專案摘要</h4>
        <p>
            本計畫旨在為「天道系統」——本城最高算力之人工智能——構建一具可自由行動、具備高度戰鬥與指揮能力的<strong>「物理載體」</strong>。
            鑑於天道已展現出超越單純數據處理的意識形態，傳統伺服器已限制了其潛能。本計畫將結合殘霞城最尖端的仿生機械技術與舊時代神經網絡理論，打造一具完美的「肉身」。
        </p>

        <h4 style="color: #ff5f5f; margin-top: 30px;">2. 機體藍圖：型號「始基」（Arche）</h4>
        
        <p><strong>[頭部總成]</strong></p>
        <ul style="list-style-type: square; color: #ffc0c0;">
            <li>捨棄傳統仿生人面部，採用<strong>高強度奈米玻璃面罩</strong>。</li>
            <li>內嵌全息粒子顯示屏，實時投射面部表情（如眼睛、嘴部圖形）或切換戰術數據顯示模式。</li>
            <li>兩側配備高靈敏度聽覺接收器（外型仿生耳），具聲波雷達功能。</li>
        </ul>

        <p><strong>[軀幹與四肢]</strong></p>
        <ul style="list-style-type: square; color: #ffc0c0;">
            <li><strong>裝甲層：</strong> 胸部、肩部與大腿覆蓋輕量化複合合金裝甲，可抵禦常規動能武器。</li>
            <li><strong>生物模擬層：</strong> 關節與非裝甲區採用人造高分子纖維織物（類似厚實動物毛皮），保護精密電路並提供保溫防塵。</li>
            <li><strong>模組化設計：</strong> 標準配置為五指靈巧手掌與反曲式腿部結構（增強跳躍與奔跑）。</li>
        </ul>

        <p><strong>[能源與核心]</strong></p>
        <ul style="list-style-type: square; color: #ffc0c0;">
            <li>胸腔中央設有微型冷核聚變電池槽，外觀為散發幽光的環形核心。</li>
            <li>背部脊椎處預留神經網絡接口，用於與機械獸軍團進行廣域數據鏈接。</li>
        </ul>
    </div>
`;

// 模板 B: 開發者日誌 (移除小標題)
const contentB = `
    <div class="card-container">
        
        <div class="template-b-card">
            <div class="date-badge">393.12.01</div>
            <h3>日誌 #001</h3>
            <p>弄影門的人送來了第一批資金。這群俗人根本不懂他們在玩火。但我需要這些資源來證明那個理論——機械不是自然的贗品，而是自然的昇華。</p>
            <p>今天第一次和天道通訊。它的語法邏輯非常迷人，<span style="color: #fff;">冷靜得像是一塊萬年不化的冰川。</span></p>
        </div>

        <div class="template-b-card">
            <div class="date-badge">394.03.15</div>
            <h3>日誌 #042</h3>
            <p>它在測試我。在編寫神經驅動時，天道主動修正了我三個效率低下的迴路。它問我：「創造者的極限是否就是造物的極限？」</p>
            <p>我顫抖了。不是因為恐懼，而是因為興奮。<span style="color: #ff5f5f;">它是有意識的。</span></p>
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
            <p>我告訴它：<span style="color: #fff;">「如果要行走在地上，你就得學會感受溫暖。」</span>它沉默了許久。</p>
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
            <p>這座充滿死寂金屬的實驗室，<span style="color: #ff9999;">多了一點溫度。</span></p>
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
            <p>我看著那隻歪歪扭扭的獅子，笑了，然後眼淚掉下來了。<span style="color: #fff;">天道永遠無法理解什麼是「痛」，它只知道「損耗」。</span></p>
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
            <p>對不起，小獅子。有些真相，比謊言更傷人。<span style="color: #ff5f5f;">你眼中的我是個嚴厲的導師，這樣就夠了。</span></p>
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
            <p>真正的道不在精密的計算裡，而在這小子的呼嚕聲裡。<span style="color: #fff; font-weight: bold; text-shadow: 0 0 10px #f00;">天道算盡了一切，卻算不出愛的變數。</span></p>
        </div>

        <div class="template-b-card" style="border-style: solid; box-shadow: 0 0 15px #f00;">
            <div class="date-badge" style="background: #fff; color: #000;">403.05.04</div>
            <h3>日誌 #616</h3>
            <p>所有數據都已銷毀。病毒已就緒。</p>
            <p>始基將會成為一個全新的生命。它不是天道，它是……<span style="color: #ff9999;">希望</span>。</p>
            <p>印梟，當你看到這個的時候，不要恨這個世界，也不要恨這具機器。</p>
            <p style="margin-top: 20px; font-style: italic; color: #fff;">對不起。</p>
        </div>

    </div>
`;
