/*
  網站目錄資料：新增或上線一個章節時，只要修改這個檔案。
  - ready: true  → 首頁與冊別目錄會顯示可點選的卡片
  - ready: false → 顯示「準備中」
  - path 是相對於網站根目錄的資料夾（結尾要有 /）
  教科書為龍騰版；其他章節做到時再加入，不要先猜章名。
*/
window.SITE = {
  title: '高中物理互動教學網',
  books: [
    {
      id: 'elective1',
      title: '選修物理 I',
      grade: '高二・龍騰版',
      path: 'elective1/',
      chapters: [
        { no: '第二章', title: '直線運動', path: 'elective1/ch2/', ready: true,
          desc: '位置、位移與路徑長、速度與速率、加速度、等加速度直線運動；含運動模擬器與教學影片', cover: 'elective1/ch2/assets/slides/slide01.jpg' },
        { no: '第三章', title: '平面運動', path: 'elective1/ch3/', ready: true,
          desc: '平面運動的描述、相對運動、拋體運動、等速圓周運動；含拋體發射台、渡河模擬與教學影片', cover: 'elective1/ch3/assets/cover.jpg' },
        { no: '第四章', title: '牛頓運動定律', path: 'elective1/ch4/', ready: true,
          desc: '力與牛頓第一運動定律、牛頓第二運動定律、牛頓第三運動定律、牛頓運動定律的應用、圓周運動的動力學；含 F = ma 實驗台、斜面與電梯模擬與教學影片', cover: 'elective1/ch4/assets/cover.jpg' },
        { no: '第五章', title: '週期運動', path: 'elective1/ch5/', ready: true,
          desc: '週期運動與等速圓周運動、簡諧運動、彈簧的簡諧運動、單擺；含參考圓、彈簧振子與單擺實驗室與教學影片', cover: 'elective1/ch5/assets/cover.jpg' },
        { no: '第六章', title: '萬有引力定律', path: 'elective1/ch6/', ready: true,
          desc: '克卜勒行星運動定律、牛頓的萬有引力定律、重力與重力加速度、人造衛星與天體運動；含行星軌道模擬器、萬有引力計算台、牛頓的砲彈與教學影片', cover: 'elective1/ch6/assets/cover.jpg' }
      ]
    }
  ]
};
