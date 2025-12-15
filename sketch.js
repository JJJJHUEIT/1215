let spriteSheet;
let spriteSheet2;
let walkSheet;
let jumpSheet;
let pushSheet;
let smileSheet2;
let fallDownSheet2;
let toolSheet;

let animation = [];
let animation2 = [];
let walkAnimation = [];
let jumpAnimation = [];
let pushAnimation = [];
let smileAnimation2 = [];
let fallDownAnimation2 = [];
let toolAnimation = [];

let spriteWidth = 1955;
let spriteHeight = 212;
let numFrames = 14;
let frameWidth;

let spriteWidth2 = 699;
let spriteHeight2 = 190;
let numFrames2 = 8;
let frameWidth2;

let smileSpriteWidth2 = 585;
let smileSpriteHeight2 = 183;
let smileNumFrames2 = 5;
let smileFrameWidth2;

let fallDownSpriteWidth2 = 2712;
let fallDownSpriteHeight2 = 156;
let fallDownNumFrames2 = 11;
let fallDownFrameWidth2;

let walkSpriteWidth = 1246;
let walkSpriteHeight = 198;
let walkNumFrames = 9;
let walkFrameWidth;

let jumpSpriteWidth = 1913;
let jumpSpriteHeight = 188;
let jumpNumFrames = 14;
let jumpFrameWidth;

let pushSpriteWidth = 1039;
let pushSpriteHeight = 146;
let pushNumFrames = 4;
let pushFrameWidth;

let toolSpriteWidth = 740;
let toolSpriteHeight = 19;
let toolNumFrames = 5;
let toolFrameWidth;

let currentFrame2 = 0;
let currentFrame = 0;
let walkCurrentFrame = 0;
let jumpCurrentFrame = 0;
let pushCurrentFrame = 0;
let smileCurrentFrame2 = 0;
let fallDownCurrentFrame2 = 0;
let animationSpeed = 0.1; // 調整這個值可以改變動畫速度，數字越小越慢
let walkAnimationSpeed = 0.2;
let jumpAnimationSpeed = 0.3;
let pushAnimationSpeed = 0.15;
let smileAnimationSpeed2 = 0.1;
let fallDownAnimationSpeed2 = 0.2;
let animationSpeed2 = 0.1;
let toolAnimationSpeed = 0.3;

// 遊戲設定
let characterX;
let characterY;
let character2X;
let character2Y;
let moveSpeed = 5;

// 角色狀態
let isJumping = false;
let jumpHeight = 150; // 角色跳躍的高度
let facingDirection = 1; // 角色面向的方向: 1=右, -1=左
let isPushing = false;
let isSmiling2 = false; // 角色2是否在微笑
let isFallingDown2 = false; // 角色2是否在倒下

// 互動距離設定
let proximityThreshold = 200; // 觸發互動的距離
let projectileHitThreshold = 100; // 飛行道具擊中判定距離
let recoveryThreshold = 150; // 角色1靠近觸發恢復的距離
let hasFired = false; // 確保每次攻擊只發射一次

// 飛行道具陣列，可以管理多個道具
let projectiles = [];

// DOM 元素與對話管理
let nameInput;
let dialogueText = "請靠近開始答題";
let character2Dialogue = "請靠近開始答題";
let dialogueStep = 0; // 0: 初始, 1: 正在輸入, 2: 已回答
let displayCharCount = 0; // 逐字顯示計數
let typingSpeed = 1.8; // 每次增加的字元數（可微調）
let bubbleOpacity = 0; // 對話框不透明度（漸入）
let bubbleTargetOpacity = 230;
let inputWidth = 220;
// 測驗相關
let quizQuestions = [];
let currentQuizIndex = 0;
let quizScore = 0;
let awaitingFeedback = false;
let feedbackTimer = 0;
let feedbackDuration = 90; // 幀數，約 1.5 秒 @60fps
let totalQuestions = 5;
// 多位提問者設定
let questionBank = [];
let questioners = []; // 每個提問者會有兩題
let activeQuestioner = -1; // 當前正在問問題的提問者索引 (-1 表示無)
let helper = { x: 0, y: 0, visible: true, lastHintFor: -1 };

function preload() {
  // 在 preload 函式中載入圖片，確保在 setup() 開始前圖片已完全載入
  // p5.js 會從 index.html 檔案的位置去尋找相對路徑
  spriteSheet = loadImage('1/stop/stop.png');
  spriteSheet2 = loadImage('2/stop/stop_2.png');
  walkSheet = loadImage('1/walk/walk.png');
  jumpSheet = loadImage('1/jump/jump.png');
  pushSheet = loadImage('1/push/push.png');
  smileSheet2 = loadImage('2/smile/smile_2.png');
  fallDownSheet2 = loadImage('2/fall_down/fall_down_2.png');
  toolSheet = loadImage('1/tool/tool.png');
}

function setup() {
  // 建立一個佔滿整個瀏覽器視窗的畫布
  createCanvas(windowWidth, windowHeight);

  // 計算單一畫格的寬度
  frameWidth = spriteWidth / numFrames;

  // 從圖片精靈中切割出每一幀並存入 animation 陣列
  for (let i = 0; i < numFrames; i++) {
    let frame = spriteSheet.get(i * frameWidth, 0, frameWidth, spriteHeight);
    animation.push(frame);
  }

  // 計算新角色動畫單一畫格的寬度並存入陣列
  frameWidth2 = spriteWidth2 / numFrames2;
  for (let i = 0; i < numFrames2; i++) {
    let frame = spriteSheet2.get(i * frameWidth2, 0, frameWidth2, spriteHeight2);
    animation2.push(frame);
  }
  
  // 計算微笑動畫單一畫格的寬度並存入陣列
  smileFrameWidth2 = smileSpriteWidth2 / smileNumFrames2;
  for (let i = 0; i < smileNumFrames2; i++) {
    let frame = smileSheet2.get(i * smileFrameWidth2, 0, smileFrameWidth2, smileSpriteHeight2);
    smileAnimation2.push(frame);
  }

  // 計算倒下動畫單一畫格的寬度並存入陣列
  fallDownFrameWidth2 = fallDownSpriteWidth2 / fallDownNumFrames2;
  for (let i = 0; i < fallDownNumFrames2; i++) {
    let frame = fallDownSheet2.get(i * fallDownFrameWidth2, 0, fallDownFrameWidth2, fallDownSpriteHeight2);
    fallDownAnimation2.push(frame);
  }

  // 計算走路動畫單一畫格的寬度並存入陣列
  walkFrameWidth = walkSpriteWidth / walkNumFrames;
  for (let i = 0; i < walkNumFrames; i++) {
    let frame = walkSheet.get(i * walkFrameWidth, 0, walkFrameWidth, walkSpriteHeight);
    walkAnimation.push(frame);
  }

  // 計算跳躍動畫單一畫格的寬度並存入陣列
  jumpFrameWidth = jumpSpriteWidth / jumpNumFrames;
  for (let i = 0; i < jumpNumFrames; i++) {
    let frame = jumpSheet.get(i * jumpFrameWidth, 0, jumpFrameWidth, jumpSpriteHeight);
    jumpAnimation.push(frame);
  }

  // 計算攻擊動畫單一畫格的寬度並存入陣列
  pushFrameWidth = pushSpriteWidth / pushNumFrames;
  for (let i = 0; i < pushNumFrames; i++) {
    let frame = pushSheet.get(i * pushFrameWidth, 0, pushFrameWidth, pushSpriteHeight);
    pushAnimation.push(frame);
  }

  // 計算飛行道具動畫單一畫格的寬度並存入陣列
  toolFrameWidth = toolSpriteWidth / toolNumFrames;
  for (let i = 0; i < toolNumFrames; i++) {
    let frame = toolSheet.get(i * toolFrameWidth, 0, toolFrameWidth, toolSpriteHeight);
    toolAnimation.push(frame);
  }

  // 設定圖片繪製模式為中心點對齊，方便將圖片置中
  imageMode(CENTER);

  // 初始化角色位置在畫布中央
  characterX = width / 2;
  characterY = height / 2;

  // 初始化新角色的位置在原本角色的左邊
  character2X = characterX - 200;
  character2Y = height / 2;

  // 建立題庫 (簡單的加法題與提示)
  questionBank = [];
  for (let a = 1; a <= 20; a++) {
    for (let b = 1; b <= 20; b++) {
      let qtext = `${a} + ${b}`;
      questionBank.push({ a: a, b: b, ans: a + b, hint: `將 ${a} 和 ${b} 相加即可` , text: qtext });
    }
  }
  // 打亂題庫
  for (let i = questionBank.length - 1; i > 0; i--) {
    let j = floor(random(i + 1));
    let tmp = questionBank[i];
    questionBank[i] = questionBank[j];
    questionBank[j] = tmp;
  }

  // 建立三個提問者，分散在場景中，每位持有兩題
  questioners = [];
  let offsets = [-300, -100, 260];
  for (let i = 0; i < 3; i++) {
    let q1 = questionBank.pop();
    let q2 = questionBank.pop();
    questioners.push({
      x: characterX + offsets[i],
      y: characterY,
      questions: [q1, q2],
      currentQ: 0,
      score: 0,
      isAsking: false,
      isFalling: false,
      frame: random(0, 2),
      frameSpeed: 0.12 + random(0, 0.08),
      tintColor: [
        [255,200,80],
        [120,200,160],
        [200,120,220]
      ][i],
      // 指派不同的 sprite 陣列：使用現有已載入的 animation 陣列
      sprite: [animation2, walkAnimation, jumpAnimation][i] || animation2
    });
  }

  // 助教位置 (右下角)
  helper.x = width - 120;
  helper.y = height - 120;
  helper.frame = 0;
  helper.frameSpeed = 0.18;

  // 產生每位提問者專屬的 tinted sprite frames（動態生成，不需要外部檔案）
  for (let i = 0; i < questioners.length; i++) {
    let q = questioners[i];
    let baseArr = q.sprite || animation2;
    let tc = q.tintColor || [255,255,255];
    let outArr = [];
    for (let f = 0; f < baseArr.length; f++) {
      let frameImg = baseArr[f];
      // 建立 graphics 並繪製加色調的幀
      let g = createGraphics(frameImg.width, frameImg.height);
      g.imageMode(CENTER);
      g.clear();
      g.tint(tc[0], tc[1], tc[2], 230);
      g.image(frameImg, frameImg.width/2, frameImg.height/2);
      g.noTint();
      outArr.push(g);
    }
    q.sprite = outArr; // 用 tint 過的幀陣列取代原本的 sprite
  }

  // 為助教也產生一組輕微 tint 的幀
  let helperBase = animation2;
  helper.frames = [];
  for (let f = 0; f < helperBase.length; f++) {
    let fi = helperBase[f];
    let g = createGraphics(fi.width, fi.height);
    g.imageMode(CENTER);
    g.clear();
    g.tint(200, 220, 255, 255);
    g.image(fi, fi.width/2, fi.height/2);
    g.noTint();
    helper.frames.push(g);
  }

  // --- 建立輸入框 ---
  nameInput = createInput(); // 建立 HTML 輸入框
  nameInput.position(-width, -height); // 先將其藏在畫面外
  nameInput.size(inputWidth, 26);
  nameInput.addClass('dialog-input');
  nameInput.attribute('placeholder', '輸入你的答案');
  nameInput.style('z-index', '22');
  nameInput.style('text-align', 'center');
  nameInput.changed(handleNameInput); // 綁定 Enter 事件
}

function draw() {
  // 設定畫布背景顏色
  background('#e6ccb2');
  // --- 繪製提問者與助教標示 ---
  for (let i = 0; i < questioners.length; i++) {
    let q = questioners[i];
    push();
    imageMode(CENTER);
    // 使用提問者自己的 sprite 陣列（可為 animation2 / walkAnimation / jumpAnimation 等）
    let arr = q.sprite || animation2;
    let idx = floor(q.frame) % (arr.length || 1);
    if (arr && arr.length && arr[idx]) {
      let tc = q.tintColor || [255,255,255];
      tint(tc[0], tc[1], tc[2], 230);
      image(arr[idx], q.x, q.y);
      noTint();
    } else {
      // fallback: 繪製圓形
      fill(180, 90, 140);
      noStroke();
      ellipse(q.x, q.y, 48, 48);
    }
    // 小標籤
    fill(255);
    textAlign(CENTER, TOP);
    textSize(12);
    text(`Q${i+1}`, q.x, q.y + 28);
    pop();
    // 更新動畫幀
    q.frame = (q.frame + q.frameSpeed) % animation2.length;
  }
  // 繪製助教
  // 助教行為：緩慢游走，並可被玩家叫到身旁（按 E）
  // 更新助教位置（簡單漫遊）
  if (!helper.target) {
    // 隨機移動目標
    if (frameCount % 240 === 0) {
      helper.target = { x: helper.x + random(-120, 120), y: helper.y + random(-80, 80) };
    }
  } else {
    // 緩速移動到目標
    helper.x = lerp(helper.x, helper.target.x, 0.02);
    helper.y = lerp(helper.y, helper.target.y, 0.02);
    if (abs(helper.x - helper.target.x) < 2 && abs(helper.y - helper.target.y) < 2) helper.target = null;
  }
  if (helper.visible) {
    push();
    imageMode(CENTER);
    // 使用 animation2 的幀做為助教動畫（若有）
    let hidx = floor(helper.frame) % animation2.length;
    if (animation2[hidx]) {
      tint(255, 255);
      image(animation2[hidx], helper.x, helper.y);
      noTint();
    } else {
      fill(40, 180, 120);
      noStroke();
      ellipse(helper.x, helper.y, 56, 56);
      fill(255);
      textAlign(CENTER, CENTER);
      textSize(12);
      text('助教', helper.x, helper.y);
    }
    pop();
    // 更新助教動畫幀
    helper.frame = (helper.frame + helper.frameSpeed) % animation2.length;
  }
  // 處理並繪製所有飛行道具
  // 從後往前遍歷，方便安全地從陣列中移除元素
  for (let i = projectiles.length - 1; i >= 0; i--) {
    let p = projectiles[i];
    p.x += p.speed * p.direction;
    
    if (p.direction === 1) {
      image(toolAnimation[floor(p.currentFrame)], p.x, p.y);
    } else {
      push();
      translate(p.x, p.y);
      scale(-1, 1);
      image(toolAnimation[floor(p.currentFrame)], 0, 0);
      pop();
    }

    // --- 飛行道具碰撞偵測 ---
    let projectileDistance = dist(p.x, p.y, character2X, character2Y);
    if (projectileDistance < projectileHitThreshold && !isFallingDown2) {
      isFallingDown2 = true; // 觸發倒下
      isSmiling2 = false; // 停止微笑
      dialogueStep = 0; // 重置對話
      nameInput.position(-width, -height); // 隱藏輸入框
      fallDownCurrentFrame2 = 0; // 從第一幀開始播放
      projectiles.splice(i, 1); // 移除擊中的飛行道具
      continue; // 繼續下一個迴圈，避免後續的越界判斷
    }

    p.currentFrame = (p.currentFrame + toolAnimationSpeed) % toolNumFrames;

    // 如果飛行道具完全離開畫布的可視範圍，就將其從陣列中移除
    // 判斷條件為：物件中心點 超出 畫布邊界 + 物件寬度的一半
    if (p.x > width + (toolFrameWidth / 2) || p.x < -(toolFrameWidth / 2)) {
      projectiles.splice(i, 1);
    }
  }
  // --- 角色2互動邏輯 ---
  // 計算兩個角色之間的距離
  let d = dist(characterX, characterY, character2X, character2Y);

  // 檢查是否靠近任一提問者，並以最近的提問者觸發問答（每位提問者各有兩題）
  if (dialogueStep === 0) {
    let nearest = -1;
    let nd = Infinity;
    for (let i = 0; i < questioners.length; i++) {
      let qer = questioners[i];
      let distTo = dist(characterX, characterY, qer.x, qer.y);
      if (distTo < nd) {
        nd = distTo;
        nearest = i;
      }
    }
    if (nearest !== -1 && nd < proximityThreshold) {
      // 若該提問者還有題目，啟動互動
      let qer = questioners[nearest];
      if (qer.currentQ < qer.questions.length) {
        activeQuestioner = nearest;
        isSmiling2 = true;
        smileCurrentFrame2 = 0;
        dialogueStep = 1; // 顯示輸入
        let q = qer.questions[qer.currentQ];
        character2Dialogue = `題目 ${qer.currentQ + 1}: ${q.a} + ${q.b} = ?`;
        displayCharCount = 0;
        // 將畫面上的角色定位到該提問者位置以顯示對話框（程式其他處會使用 character2X/Y）
        character2X = qer.x;
        character2Y = qer.y;
        // 臨時顯示輸入框（之後會由氣泡定位）
        nameInput.position(characterX - 75, characterY - 120);
      }
    }
  }

  // --- 繪製新角色 ---
  if (isFallingDown2) {
    // 播放倒下動畫
    push();
    translate(character2X, character2Y);
    // 根據角色1的位置決定倒下時的朝向
    if (characterX < character2X) {
      scale(-1, 1);
    }
    image(fallDownAnimation2[floor(fallDownCurrentFrame2)], 0, 0);
    pop();

    // 動畫播放一次後停在最後一幀
    if (fallDownCurrentFrame2 < fallDownNumFrames2 - 1) {
      fallDownCurrentFrame2 += fallDownAnimationSpeed2;
    }

    // 如果玩家靠近，則恢復
    if (d < recoveryThreshold) {
      isFallingDown2 = false;
    }
  } else if (isSmiling2) {
    // 播放微笑動畫
    push();
    translate(character2X, character2Y);
    // 根據角色1的位置決定微笑時的朝向
    if (characterX < character2X) {
      scale(-1, 1);
    }
    image(smileAnimation2[floor(smileCurrentFrame2)], 0, 0);
    pop();

    // 持續播放微笑動畫
    smileCurrentFrame2 = (smileCurrentFrame2 + smileAnimationSpeed2);
    // 如果動畫播完，就停在最後一幀
    if (smileCurrentFrame2 >= smileNumFrames2) smileCurrentFrame2 = smileNumFrames2 - 1;

    // --- 在角色2上方顯示全新風格對話框（深色+霓虹邊框+打字效果） ---
    push();
    textSize(14);
    textAlign(LEFT, TOP);
    let textPadding = 12;
    let maxBoxWidth = 320;

    // 決定要顯示的文字（若已回答則使用打字效果）
    let fullText = character2Dialogue || "";
    if (dialogueStep === 2) {
      if (displayCharCount < fullText.length) displayCharCount += typingSpeed;
    }
    let displayLen = floor(displayCharCount);
    if (dialogueStep !== 2) displayLen = fullText.length;
    let displayText = fullText.substring(0, displayLen);

    // 文字換行（依顯示文字換行）
    let words = displayText.split(/\s+/);
    let lines = [];
    let cur = "";
    for (let w of words) {
      let test = cur ? cur + ' ' + w : w;
      if (textWidth(test) + textPadding * 2 > maxBoxWidth) {
        if (cur) lines.push(cur);
        cur = w;
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);

    let textLineHeight = 20;
    let contentWidth = 0;
    for (let l of lines) contentWidth = max(contentWidth, textWidth(l));
    let boxWidth = min(maxBoxWidth, contentWidth + textPadding * 2 + 56); // 留出頭像空間
    let boxHeight = max(44, lines.length * textLineHeight + textPadding * 2);
    let boxX = character2X - boxWidth / 2;
    let boxY = character2Y - (smileSpriteHeight2 / 2) - boxHeight - 20;

    // 漸入不透明度
    bubbleOpacity = lerp(bubbleOpacity, bubbleTargetOpacity, 0.14);

    // 使用 canvas context 加陰影
    let ctx = drawingContext;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 8;

    // 深色主體
    noStroke();
    fill(18, 20, 30, bubbleOpacity);
    rect(boxX, boxY, boxWidth, boxHeight, 14);

    // 內部微光條紋
    fill(255, 255, 255, 6);
    rect(boxX, boxY + 2, boxWidth, 6, 12);
    ctx.restore();

    // 霓虹邊框
    stroke(90, 200, 255, 180);
    strokeWeight(2);
    noFill();
    rect(boxX, boxY, boxWidth, boxHeight, 14);

    // 尾巴（更俐落）
    noStroke();
    fill(18, 20, 30, bubbleOpacity);
    let tailX = character2X;
    let tailY = boxY + boxHeight - 6;
    beginShape();
    vertex(tailX - 10, tailY);
    vertex(tailX, tailY + 14);
    vertex(tailX + 10, tailY);
    endShape(CLOSE);

    // 頭像（左側圓）
    let avatarX = boxX + textPadding + 18;
    let avatarY = boxY + boxHeight / 2;
    noStroke();
    fill(255, 120, 80);
    ellipse(avatarX, avatarY, 34, 34);
    fill(255, 255, 255, 140);
    ellipse(avatarX - 6, avatarY - 6, 10, 10);

    // 繪製文字（頭像右側）
    fill(230, 240, 255);
    noStroke();
    let textX = boxX + textPadding + 44;
    let textY = boxY + textPadding;
    for (let i = 0; i < lines.length; i++) {
      text(lines[i], textX, textY + i * textLineHeight);
    }

    // 若還在輸入階段，定位輸入框於氣泡下方
    if (dialogueStep === 1) {
      let inputX = boxX + (boxWidth - inputWidth) / 2;
      let inputY = boxY + boxHeight + 8;
      nameInput.position(constrain(inputX, 6, width - inputWidth - 6), constrain(inputY, 6, height - 36));
    } else {
      // 已回答後隱藏輸入框
      nameInput.position(-width, -height);
    }

    pop();

    // 如果玩家已輸入完畢且移開，則重置對話
    if (d >= proximityThreshold) {
      isSmiling2 = false;
      dialogueStep = 0;
      character2Dialogue = "請靠近開始答題";
      nameInput.position(-width, -height); // 當角色1遠離時，隱藏輸入框
    }

    // 處理回饋等待：顯示一段時間後推進該提問者的題目或結束該提問者測驗
    if (awaitingFeedback && activeQuestioner !== -1) {
      feedbackTimer++;
      if (feedbackTimer > feedbackDuration) {
        awaitingFeedback = false;
        let qer = questioners[activeQuestioner];
        // 推進此提問者的題目索引
        qer.currentQ++;
        if (qer.currentQ < qer.questions.length) {
          let q = qer.questions[qer.currentQ];
          character2Dialogue = `題目 ${qer.currentQ + 1}: ${q.a} + ${q.b} = ?`;
          dialogueStep = 1; // 顯示輸入框
          displayCharCount = 0;
        } else {
          // 該提問者題目完成，顯示成績
          character2Dialogue = `測驗結束！你答對 ${qer.score} / ${qer.questions.length} 題。`;
          dialogueStep = 2; // 顯示成績（打字效果）
          bubbleTargetOpacity = 255;
          // 解除目前互動（玩家可稍後再靠近）
          activeQuestioner = -1;
        }
      }
    }
  } else {
    // 播放待機動畫，並根據角色1位置轉向
    if (characterX < character2X) {
      // 角色1在左邊，角色2朝左
      push();
      translate(character2X, character2Y);
      scale(-1, 1); // 水平翻轉
      image(animation2[floor(currentFrame2)], 0, 0);
      pop();
    } else {
      // 角色1在右邊，角色2恢復正常朝向 (朝右)
      image(animation2[floor(currentFrame2)], character2X, character2Y);
    }
    // 更新待機動畫的畫格
    currentFrame2 = (currentFrame2 + animationSpeed2) % numFrames2;
  }

  // 優先處理跳躍狀態
  if (isPushing) {
    // 播放攻擊動畫
    if (facingDirection === 1) {
      image(pushAnimation[floor(pushCurrentFrame)], characterX, characterY);
    } else {
      push();
      translate(characterX, characterY);
      scale(-1, 1);
      image(pushAnimation[floor(pushCurrentFrame)], 0, 0);
      pop();
    }

    pushCurrentFrame += pushAnimationSpeed;

    // 在動畫的特定幀產生飛行道具
    if (floor(pushCurrentFrame) === 3 && !hasFired) {
      let newProjectile = {
        x: characterX + (50 * facingDirection), // 在角色前方產生
        y: characterY - 20, // 調整Y軸位置
        direction: facingDirection,
        speed: 12,
        currentFrame: 0
      };
      projectiles.push(newProjectile); // 將新道具加入陣列
      hasFired = true; // 標記本次攻擊已發射
    }

    // 動畫結束後，返回待機
    if (pushCurrentFrame >= pushNumFrames) {
      isPushing = false;
      pushCurrentFrame = 0;
    }
  } else if (isJumping) {
    // 根據目前播放的畫格計算 Y 軸位移，形成拋物線
    let jumpProgress = jumpCurrentFrame / (jumpNumFrames -1); // 0 到 1 的進度
    let currentJumpHeight = sin(jumpProgress * PI) * jumpHeight;
    let yPos = characterY - currentJumpHeight;

    // 根據角色方向繪製跳躍動畫
    if (facingDirection === 1) {
      // 面向右
      image(jumpAnimation[floor(jumpCurrentFrame)], characterX, yPos);
    } else {
      // 面向左，翻轉圖片
      push();
      translate(characterX, yPos);
      scale(-1, 1);
      image(jumpAnimation[floor(jumpCurrentFrame)], 0, 0);
      pop();
    }

    // 更新跳躍動畫畫格
    jumpCurrentFrame += jumpAnimationSpeed;

    // 如果動畫播放完畢
    if (jumpCurrentFrame >= jumpNumFrames) {
      isJumping = false; // 結束跳躍狀態
      jumpCurrentFrame = 0; // 重置畫格計數器
    }
  } else {
    // 非跳躍狀態下，檢查左右移動
    if (keyIsDown(RIGHT_ARROW)) {
      facingDirection = 1; // 更新方向為右
      // 更新角色位置
      characterX += moveSpeed;
      // 顯示走路動畫
      image(walkAnimation[floor(walkCurrentFrame)], characterX, characterY);
      // 更新走路動畫的畫格
      walkCurrentFrame = (walkCurrentFrame + walkAnimationSpeed) % walkNumFrames;
    } else if (keyIsDown(LEFT_ARROW)) {
      facingDirection = -1; // 更新方向為左
      // 更新角色位置
      characterX -= moveSpeed;
      
      // 透過 translate 和 scale(-1, 1) 來水平翻轉圖片
      push(); // 儲存目前的繪圖設定
      translate(characterX, characterY); // 將原點移動到角色位置
      scale(-1, 1); // 水平翻轉座標系
      image(walkAnimation[floor(walkCurrentFrame)], 0, 0); // 在新的原點繪製圖片
      pop(); // 恢復原本的繪圖設定

      // 更新走路動畫的畫格
      walkCurrentFrame = (walkCurrentFrame + walkAnimationSpeed) % walkNumFrames;
    } else {
      // 顯示待機動畫
      image(animation[floor(currentFrame)], characterX, characterY);
      // 更新待機動畫的畫格
      currentFrame = (currentFrame + animationSpeed) % numFrames;
    }
  }
}

// 當瀏覽器視窗大小改變時，自動調整畫布大小
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// 處理玩家名稱輸入的函式
function handleNameInput() {
  let val = nameInput.value().trim();
  if (val === '') return;
  // 當前若在輸入階段，視為回答該提問者的題目
  if (dialogueStep === 1 && activeQuestioner !== -1) {
    let qer = questioners[activeQuestioner];
    if (qer && qer.currentQ < qer.questions.length) {
      let num = parseInt(val, 10);
      let q = qer.questions[qer.currentQ];
      let feedback = '';
      if (!isNaN(num) && num === q.ans) {
        qer.score++;
        feedback = '正確！';
      } else {
        feedback = `錯誤，答案是 ${q.ans}`;
      }
      // 顯示回饋文字，使用打字效果
      character2Dialogue = feedback;
      displayCharCount = 0;
      dialogueStep = 2; // 顯示回饋（打字效果）
      awaitingFeedback = true;
      feedbackTimer = 0;
      nameInput.value('');
      nameInput.position(-width, -height); // 隱藏輸入框於回饋階段
    }
  }
}

// 偵測單次按鍵事件來觸發跳躍
function keyPressed() {
  if (keyCode === UP_ARROW && !isJumping) {
    isJumping = true;
  } else if (keyCode === DOWN_ARROW && !isJumping && !isPushing) { // DOWN_ARROW 是往下鍵
    isPushing = true;
    hasFired = false; // 重置發射旗標
  }
  // 助教提示：按 H 顯示目前題目的提示（若有活躍提問者且正在輸入）
  if ((key === 'h' || key === 'H') && activeQuestioner !== -1 && dialogueStep === 1) {
    let qer = questioners[activeQuestioner];
    if (qer && qer.currentQ < qer.questions.length) {
      let q = qer.questions[qer.currentQ];
      character2Dialogue = `提示：${q.hint}`;
      displayCharCount = 0;
      dialogueStep = 2; // 顯示提示文字
      // 記錄助教最後提示的對象
      helper.lastHintFor = activeQuestioner;
    }
  }
  // 助教互動：按 E 並靠近助教，助教會靠近玩家並給出提示（若附近有題目）
  if (key === 'e' || key === 'E') {
    let distToHelper = dist(characterX, characterY, helper.x, helper.y);
    if (distToHelper < 160) {
      // 叫助教到玩家旁
      helper.target = { x: characterX + 60 * facingDirection, y: characterY };
      // 若有活躍提問者，給該提問者目前題目的提示；否則找最近有題目的提問者
      let qIndex = activeQuestioner;
      if (qIndex === -1) {
        // 找最近還有題目的提問者
        let nd = Infinity;
        for (let i = 0; i < questioners.length; i++) {
          let qer = questioners[i];
          if (qer.currentQ >= qer.questions.length) continue;
          let d2 = dist(characterX, characterY, qer.x, qer.y);
          if (d2 < nd) { nd = d2; qIndex = i; }
        }
      }
      if (qIndex !== -1) {
        let qer = questioners[qIndex];
        let q = qer.questions[qer.currentQ];
        character2Dialogue = `助教提示：${q.hint}`;
        displayCharCount = 0;
        dialogueStep = 2;
        helper.lastHintFor = qIndex;
        // 將對話框顯示在助教頭上
        character2X = helper.x;
        character2Y = helper.y - 40;
      }
    }
  }
}
