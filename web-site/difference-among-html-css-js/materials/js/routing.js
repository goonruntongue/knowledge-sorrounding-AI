// js
// 教材ページ（web-site/index.html）から来たときだけ、URL に ?from=guide が付く。
// そのときだけ「教材ページへ戻る」を出し、3 つの表示を切り替えても ?from=guide を引き継ぐ。
// 直接開いたときやホーム画面のアプリ（start_url にクエリなし）では出さない。
var FROM_GUIDE = /(?:^|[?&])from=guide(?:&|$)/.test(location.search);
var KEEP_QUERY = FROM_GUIDE ? '?from=guide' : '';
$('button#toHTML').on('click', function() {
    location.href = "../start.html" + KEEP_QUERY
});

$('button#toCSS').on('click', function() {
    location.href = "./css.html" + KEEP_QUERY
});
$('button#toJavascript').on('click', function() {
    location.href = "./all.html" + KEEP_QUERY
});

$('.logo').css({
    'cursor': 'pointer'
});
// $('.logo').on('click',function(){
//     location.href="#";
// });
$('.logo').on('click', function() {
    $('html,body').animate({
        'scrollTop': $('#anchor_top').offset().top
    }, 1000);
});
$(document).on('keydown', function(e) {
    var key = e.keyCode;
    switch (key) {
        case 27:
            $('.modal').fadeToggle();
            break;
    }
})

// 元の教材ページへ戻るボタン（教材ページから来たときだけ）。
;(function() {
    if (!FROM_GUIDE) return;
    var back = document.createElement('a');
    back.href = '../../index.html';
    back.textContent = '← 教材ページへ戻る';
    back.setAttribute('aria-label', '「WEBサイトとは」の教材ページへ戻る');
    back.style.cssText = 'position:fixed;top:10px;left:10px;z-index:2147483000;display:inline-block;padding:8px 14px;border:2px solid #fff;border-radius:999px;background:#18385e;color:#fff;font:700 14px/1.2 sans-serif;text-decoration:none;box-shadow:0 3px 8px rgba(0,0,0,.35);writing-mode:horizontal-tb;';
    back.style.transition = 'background-color .15s, transform .15s, box-shadow .15s';
    var lit = function(on) { back.style.background = on ? '#2f6fb0' : '#18385e'; back.style.transform = on ? 'translateY(-2px)' : 'none'; back.style.boxShadow = on ? '0 7px 14px rgba(0,0,0,.4)' : '0 3px 8px rgba(0,0,0,.35)'; };
    back.addEventListener('mouseenter', function() { lit(true); });
    back.addEventListener('mouseleave', function() { lit(false); });
    back.addEventListener('focus', function() { lit(true); });
    back.addEventListener('blur', function() { lit(false); });
    document.body.appendChild(back);
})();
