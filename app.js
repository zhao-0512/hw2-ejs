const express = require('express');
const path = require('path');
const app = express();

// 設定樣板引擎為 ejs
app.set('view engine', 'ejs');

// 設定樣板存放路徑
app.set('views', path.resolve(__dirname, './views'));

// 定義 /hero 路由
app.get('/hero', (req, res) => {
    const heroes = ['關羽', '張飛', '趙雲', '馬超', '黃忠'];
    const myStudentId = '24113116'; // ⚠️ 請在這裡填入你的學號

    res.render('hero', { 
        title: '三國英雄榜',
        studentId: myStudentId,
        heroes: heroes
    });
});

// 設定 Port 並啟動伺服器
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`伺服器運作中：http://localhost:${PORT}/hero`);
});